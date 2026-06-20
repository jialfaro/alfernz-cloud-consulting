import { NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType, type ResponseSchema } from '@google/generative-ai';
import { JARVIS_SYSTEM_PROMPT, getFallbackAnswer, detectLang } from '@/lib/jarvis-prompt';
import { ALFERNZ_KNOWLEDGE_BASE } from '@/lib/knowledge-base';
import { normalizeLead, saveLead } from '@/lib/leads';

// Route handlers are not cached for POST, but make intent explicit.
export const dynamic = 'force-dynamic';
// Node runtime so we can persist leads to the filesystem.
export const runtime = 'nodejs';

type Lang = 'es' | 'en';
type HistoryTurn = { role: 'user' | 'jarvis'; text: string };
type Action = { label: string; query: string };

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL_NAME = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Structured output: Alfernz AI returns a reply plus optional quick-reply buttons.
const RESPONSE_SCHEMA: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    reply: {
      type: SchemaType.STRING,
      description: 'Respuesta breve para el usuario (máx. 3-4 líneas), en su idioma.',
    },
    actions: {
      type: SchemaType.ARRAY,
      description: '0 a 3 botones de respuesta rápida relevantes al contexto, en el idioma del usuario.',
      items: {
        type: SchemaType.OBJECT,
        properties: {
          label: { type: SchemaType.STRING, description: 'Texto corto del botón.' },
          query: { type: SchemaType.STRING, description: 'Mensaje que se enviará si el usuario pulsa el botón.' },
        },
        required: ['label', 'query'],
      },
    },
    lead: {
      type: SchemaType.OBJECT,
      description: 'Datos de contacto SOLO si el usuario los dio en la conversación. Omite los que no conozcas; no inventes.',
      nullable: true,
      properties: {
        name: { type: SchemaType.STRING },
        company: { type: SchemaType.STRING },
        email: { type: SchemaType.STRING },
        phone: { type: SchemaType.STRING },
        requirement: { type: SchemaType.STRING },
      },
    },
  },
  required: ['reply'],
};

function sanitizeActions(raw: unknown): Action[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((a): a is Action =>
      !!a && typeof a.label === 'string' && a.label.trim() !== '' &&
      typeof a.query === 'string' && a.query.trim() !== '')
    .slice(0, 3)
    .map((a) => ({ label: a.label.trim(), query: a.query.trim() }));
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const message: string = body?.message;
  const history: HistoryTurn[] = Array.isArray(body?.history) ? body.history : [];
  // Honor an explicit lang if sent; otherwise auto-detect from the message.
  const lang: Lang = body?.lang === 'en' || body?.lang === 'es' ? body.lang : detectLang(body?.message);

  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  // No API key configured: serve the offline consulting simulator.
  if (!GEMINI_API_KEY) {
    return NextResponse.json({ response: getFallbackAnswer(message, lang), actions: [] });
  }

  try {
    const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = ai.getGenerativeModel({
      model: MODEL_NAME,
      systemInstruction: `${JARVIS_SYSTEM_PROMPT}\n\n=== BASE DE CONOCIMIENTO ===\n${ALFERNZ_KNOWLEDGE_BASE}`,
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    });

    // Map prior turns into Gemini's chat history format (user/model roles).
    const mapped = history
      .filter((t) => t && typeof t.text === 'string' && t.text.trim())
      .map((t) => ({
        role: t.role === 'jarvis' ? ('model' as const) : ('user' as const),
        parts: [{ text: t.text }],
      }));
    // Gemini requires the history to START with a 'user' turn (the widget's first
    // entry is the assistant greeting), so drop any leading 'model' turns.
    while (mapped.length && mapped[0].role === 'model') mapped.shift();

    const chat = model.startChat({ history: mapped });

    // Retry transient errors (503 high demand / 429 rate limit) with backoff.
    let lastErr: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const result = await chat.sendMessage(message);
        const text = result.response.text().trim();
        const parsed = JSON.parse(text) as { reply?: string; actions?: unknown; lead?: unknown };
        const reply = (parsed.reply || '').trim();

        // Persist contact data if the user provided any.
        const lead = normalizeLead(parsed.lead);
        if (lead) await saveLead(lead);

        return NextResponse.json({
          response: reply || getFallbackAnswer(message, lang),
          actions: sanitizeActions(parsed.actions),
          leadCaptured: !!lead,
        });
      } catch (err) {
        lastErr = err;
        const status = (err as { status?: number })?.status;
        if (status !== 503 && status !== 429) throw err;
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
      }
    }
    throw lastErr;
  } catch (error) {
    console.error('[Alfernz AI] Gemini error, serving fallback:', error);
    // Graceful degradation so the widget never breaks for the visitor.
    return NextResponse.json({ response: getFallbackAnswer(message, lang), actions: [] });
  }
}

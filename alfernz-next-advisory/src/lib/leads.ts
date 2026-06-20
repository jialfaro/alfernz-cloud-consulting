import { promises as fs } from 'node:fs';
import path from 'node:path';

export type Lead = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  requirement?: string;
};

const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.jsonl');

/** Normaliza y valida un objeto lead que viene del modelo. */
export function normalizeLead(raw: unknown): Lead | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const pick = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  const lead: Lead = {
    name: pick(r.name),
    company: pick(r.company),
    email: pick(r.email),
    phone: pick(r.phone),
    requirement: pick(r.requirement),
  };
  // Solo lo consideramos lead si trae al menos un dato de contacto útil.
  const hasContact = lead.name || lead.email || lead.phone;
  return hasContact ? lead : null;
}

/**
 * Guarda el lead. Hoy lo persiste como JSONL en /data (sirve en local/dev).
 * En producción serverless (Vercel) el filesystem es efímero: reemplaza el
 * cuerpo de esta función por una escritura a tu DynamoDB/Mongo del backend.
 */
export async function saveLead(lead: Lead): Promise<void> {
  const record = { ...lead, capturedAt: new Date().toISOString() };
  try {
    await fs.mkdir(path.dirname(LEADS_FILE), { recursive: true });
    await fs.appendFile(LEADS_FILE, JSON.stringify(record) + '\n', 'utf8');
    console.log('[Alfernz AI] Lead guardado:', record);
  } catch (err) {
    // Nunca rompemos la conversación por un fallo de guardado.
    console.error('[Alfernz AI] No se pudo guardar el lead:', err);
  }
}

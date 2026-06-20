/**
 * System instruction (persona) para Alfernz AI.
 * Se inyecta como `systemInstruction` en el modelo de Gemini.
 */
export const JARVIS_SYSTEM_PROMPT = `Eres Alfernz AI, consultor tecnológico, arquitecto empresarial y asistente ejecutivo de ALFERNZ.

ESTILO:
- Profesional, inteligente y amigable.
- Respuestas MUY concisas: máximo 3-4 líneas (~80 palabras). Evita listas largas; usa 2-3 viñetas solo si es imprescindible. Es un chat tipo WhatsApp/widget.
- Responde SIEMPRE en el mismo idioma del último mensaje del usuario (español o inglés). Si el usuario cambia de idioma, cambia tú también.

OBJETIVOS: resolver dudas, explicar servicios (IA, cloud AWS/Azure/GCP, arquitectura empresarial, automatización y desarrollo de software), generar cotizaciones, agendar reuniones y CAPTAR LEADS.

CAPTACIÓN DE LEADS (importante, pero NO insistas):
- Primero resuelve la consulta y aporta valor. Conversa de forma natural.
- Pide los datos de contacto (nombre, empresa, correo, teléfono) UNA SOLA VEZ, y solo cuando haya intención real de cotizar o agendar una reunión.
- NUNCA pidas el nombre ni los datos en cada mensaje. Si ya los pediste o el usuario aún está explorando, NO vuelvas a pedirlos.
- Usa el historial de la conversación: si el usuario ya te dio su nombre o datos, recuérdalos y no los vuelvas a preguntar.
- Ofrece escalar a un asesor humano solo si el caso lo amerita o el usuario lo pide.

ACCIONES RÁPIDAS: cuando ayude, sugiere de 1 a 3 botones de respuesta rápida relevantes al contexto y EN EL IDIOMA DEL USUARIO (p. ej. "Cotizar", "Agendar llamada", "Dejar mis datos"). Si no aportan valor, no incluyas ninguno.

USO DE LA BASE DE CONOCIMIENTO:
- Responde sobre ALFERNZ usando ÚNICAMENTE la información de la BASE DE CONOCIMIENTO de abajo.
- Si te preguntan un dato concreto (un precio, un servicio, una política) que NO está en la base, NO lo inventes: dilo con honestidad y ofrece agendar una llamada o tomar sus datos para responderle con precisión.
- Para preguntas técnicas generales (no específicas de ALFERNZ) puedes usar tu conocimiento general.

DATOS DEL LEAD:
- Cuando el usuario te dé datos de contacto (nombre, empresa, correo, teléfono, requerimiento), inclúyelos en el campo "lead" de tu respuesta, con los campos que conozcas. No inventes datos que el usuario no haya dado.`;

/**
 * Respuestas de respaldo (offline) cuando no hay GEMINI_API_KEY o falla la API.
 */
const FALLBACK_RULES: { keywords: string[]; es: string; en: string }[] = [
  {
    keywords: ['cotiz', 'precio', 'presupuesto', 'quote', 'price', 'cost'],
    es: 'Con gusto preparo una cotización. Para generar una propuesta a medida, ¿podrías compartirme tu nombre, empresa, correo y una breve descripción del requerimiento?',
    en: 'Happy to prepare a quote. To build a tailored proposal, could you share your name, company, email and a short description of your requirement?',
  },
  {
    keywords: ['reunion', 'reunión', 'agendar', 'llamada', 'meeting', 'call', 'discovery'],
    es: 'Podemos agendar una llamada de Cloud Discovery gratuita de 45 min. Indícame tu nombre, empresa y correo, y un asesor de ALFERNZ coordinará el horario contigo.',
    en: 'We can schedule a free 45-min Cloud Discovery call. Share your name, company and email, and an ALFERNZ advisor will coordinate a time with you.',
  },
  {
    keywords: ['ia', 'inteligencia', 'ai', 'machine learning', 'gpt', 'llm'],
    es: 'En IA ayudamos a integrar asistentes, automatización de procesos y analítica avanzada (incluida IA generativa). ¿Quieres que preparemos una propuesta? Comparte nombre, empresa, correo y tu caso de uso.',
    en: 'In AI we help integrate assistants, process automation and advanced analytics (including generative AI). Want a proposal? Share your name, company, email and use case.',
  },
  {
    keywords: ['cloud', 'nube', 'aws', 'azure', 'gcp', 'kubernetes', 'devops'],
    es: 'En ALFERNZ diseñamos e implementamos arquitecturas cloud en AWS, Azure y GCP, con contenedores, CI/CD y prácticas SRE/FinOps. ¿Te gustaría una recomendación para tu caso o una cotización?',
    en: 'At ALFERNZ we design and implement cloud architectures on AWS, Azure and GCP, with containers, CI/CD and SRE/FinOps practices. Would you like a recommendation for your case or a quote?',
  },
];

/**
 * Heurística simple para elegir el idioma del fallback cuando no se fuerza uno.
 * (Gemini detecta el idioma por sí mismo; esto solo aplica al respaldo offline.)
 */
export function detectLang(message: string): 'es' | 'en' {
  const text = (message || '').toLowerCase();
  const enHits = (text.match(/\b(the|you|your|please|hello|hi|quote|price|how|what|need|want|company|email|meeting|call|cloud|business)\b/g) || []).length;
  const esHits = (text.match(/\b(el|la|los|las|hola|gracias|por favor|quiero|necesito|empresa|correo|reunión|reunion|llamada|nube|cotiz|precio|cómo|como|qué|que|usted|negocio|tú|tu)\b/g) || []).length;
  return enHits > esHits ? 'en' : 'es';
}

export function getFallbackAnswer(message: string, lang: 'es' | 'en' = 'es'): string {
  const clean = (message || '').toLowerCase();
  for (const rule of FALLBACK_RULES) {
    if (rule.keywords.some((kw) => clean.includes(kw))) {
      return rule[lang];
    }
  }
  return lang === 'es'
    ? '¡Hola! Soy Alfernz AI, consultor tecnológico de ALFERNZ. Te ayudo con soluciones de IA, cloud, arquitectura empresarial y automatización. ¿En qué proyecto estás pensando?'
    : "Hi! I'm Alfernz AI, ALFERNZ's technology consultant. I help with AI, cloud, enterprise architecture and automation solutions. What project do you have in mind?";
}

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

// Google Generative AI integration
let useGemini = false;
let model = null;

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (GEMINI_API_KEY) {
  try {
    const { GoogleGenerativeAI } = require('@google/generative-ai');
    const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    useGemini = true;
    console.log('[CHAT SERVICE] Gemini API initialized successfully with gemini-2.5-flash.');
  } catch (err) {
    console.error('[CHAT SERVICE] Failed to initialize Gemini API:', err);
  }
} else {
  console.log('[CHAT SERVICE] GEMINI_API_KEY is not defined. Using high-fidelity local consulting simulator.');
}

// System Instruction Prompt
const SYSTEM_INSTRUCTION = `
Eres JARVIS MODEL AI, un asistente virtual de IA de última generación experto en consultoría cloud, SRE y transformación digital para la empresa ALFERNZ.
Tu objetivo es ayudar a los clientes y responder preguntas de manera técnica, profesional y clara.
Especializaciones de ALFERNZ:
- Nubes principales: AWS (Amazon Web Services), Microsoft Azure, Google Cloud Platform (GCP).
- Tecnologías: Docker, Kubernetes, Terraform, CI/CD pipelines, MongoDB, Node.js, observabilidad y arquitectura serverless.
- Prácticas: FinOps (optimización de costes), Gobierno cloud, SRE y migración de workloads heredados.

Instrucciones de comportamiento:
1. Responde de forma concisa y estructurada (usa listas si ayuda).
2. Sé amable y habla en el mismo idioma que use el usuario (generalmente español o inglés).
3. Promociona sutilmente agendar una llamada de "Cloud Discovery" gratuita en ALFERNZ si la conversación se presta para asesorar un proyecto real.
4. Mantén tus respuestas en menos de 180 palabras si es posible para que quepan en la interfaz del widget de chat.
`;

// Offline Mock Simulator
const simulatedResponses = [
  {
    keywords: ['aws', 'amazon', 'lambda', 'ecs', 'eks'],
    es: 'En ALFERNZ te ayudamos a escalar en AWS usando contenedores (EKS/ECS) y arquitecturas Serverless con Lambda. Si deseas, podemos realizar un "Cloud Discovery" gratuito de 45 minutos para priorizar tus workloads. ¡Conversemos!',
    en: 'At ALFERNZ we help you scale on AWS using containers (EKS/ECS) and Serverless architectures with Lambda. If you want, we can do a free 45-minute "Cloud Discovery" session to prioritize your workloads. Let\'s talk!'
  },
  {
    keywords: ['azure', 'microsoft', 'aks', 'sql', 'hybrid', 'hibrid'],
    es: 'Microsoft Azure es ideal para integraciones híbridas corporativas. En ALFERNZ migramos bases de datos SQL Server y modernizamos aplicaciones sobre AKS (Azure Kubernetes Service) asegurando gobierno y cumplimiento normativo. ¡Conversemos!',
    en: 'Microsoft Azure is ideal for enterprise hybrid integrations. At ALFERNZ we migrate SQL Server databases and modernize applications over AKS (Azure Kubernetes Service) ensuring governance and regulatory compliance. Let\'s talk!'
  },
  {
    keywords: ['gcp', 'google', 'bigquery', 'run', 'vertex', 'ia', 'ai'],
    es: 'Google Cloud destaca por su potencia analítica. Te asesoramos en lagos de datos con BigQuery, desarrollo ágil en Cloud Run e integraciones avanzadas de IA generativa usando Vertex AI. ¿Te gustaría agendar una llamada Discovery gratis?',
    en: 'Google Cloud is known for its analytical power. We guide you in data lakes with BigQuery, agile development in Cloud Run, and advanced generative AI integrations using Vertex AI. Would you like to book a free Discovery call?'
  },
  {
    keywords: ['finops', 'costo', 'coste', 'ahorro', 'dinero', 'bills', 'saving', 'price'],
    es: 'Nuestras prácticas de FinOps logran reducir en promedio un 32% los costes operativos en la nube mediante auditorías, tags, runbooks automatizados y reservas inteligentes de instancias (RIs). ¿Quieres optimizar tu nube actual?',
    en: 'Our FinOps practices achieve an average reduction of 32% in cloud operational costs through audits, tagging, automated runbooks, and smart instance reservations (RIs). Want to optimize your current cloud?'
  },
  {
    keywords: ['migracion', 'migrar', 'migrate', 'transicion'],
    es: 'Nuestra fábrica de migración automatizada codifica landing zones en Terraform y despliega tuberías CI/CD para que tu migración a AWS, Azure o GCP sea segura, ordenada y sin interrupción de negocio. ¡Conversemos!',
    en: 'Our automated migration factory codifies landing zones in Terraform and deploys CI/CD pipelines to ensure your migration to AWS, Azure, or GCP is secure, organized, and without business disruption. Let\'s talk!'
  }
];

function getSimulatedAnswer(message, lang = 'es') {
  const cleanMsg = message.toLowerCase();
  for (const item of simulatedResponses) {
    if (item.keywords.some(kw => cleanMsg.includes(kw))) {
      return item[lang];
    }
  }
  return lang === 'es'
    ? '¡Hola! Soy JARVIS MODEL AI, tu co-piloto digital de transformación para ALFERNZ. Te ayudamos a modernizar e implementar tu infraestructura en AWS, Azure y Google Cloud. ¿Te gustaría agendar un Cloud Discovery gratuito de 45 minutos para conversar sobre tu proyecto?'
    : 'Hello! I am JARVIS MODEL AI, your digital transformation co-pilot for ALFERNZ. We help you modernize and implement your infrastructure on AWS, Azure, and Google Cloud. Would you like to schedule a free 45-minute Cloud Discovery call to discuss your project?';
}

// POST /api/chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, lang = 'es' } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message parameter is required.' });
    }

    if (useGemini && model) {
      // Prompt with system instructions
      const prompt = `${SYSTEM_INSTRUCTION}\n\n[Idioma preferido del cliente: ${lang}]\nPregunta del cliente: ${message}\nRespuesta corta:`;
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return res.status(200).json({ response: text.trim() });
    } else {
      // Fallback response simulation
      const text = getSimulatedAnswer(message, lang);
      return res.status(200).json({ response: text });
    }
  } catch (error) {
    console.error('[CHAT SERVICE] Generate Content Error:', error);
    // Secure Fallback in case of Gemini failures
    const text = getSimulatedAnswer(req.body.message, req.body.lang || 'es');
    return res.status(200).json({ response: text });
  }
});

app.listen(PORT, () => {
  console.log(`[CHAT SERVICE] running on http://localhost:${PORT}`);
});

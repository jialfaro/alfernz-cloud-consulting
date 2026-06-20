/**
 * BASE DE CONOCIMIENTO DE ALFERNZ
 * ================================
 * Esta es la información que Alfernz AI usa para responder. Para que el agente
 * "aprenda" algo nuevo (un servicio, un precio, una pregunta frecuente), edita
 * este archivo y guarda: el cambio aplica de inmediato, sin reentrenar nada.
 *
 * Mantén el contenido conciso y veraz. Si un dato no está aquí, instruye al
 * agente (en el prompt) a NO inventarlo y a ofrecer agendar una llamada.
 */
export const ALFERNZ_KNOWLEDGE_BASE = `
# SOBRE ALFERNZ
ALFERNZ es una consultora de tecnología especializada en Inteligencia Artificial,
Cloud, arquitectura empresarial, automatización y desarrollo de software a medida.
Acompañamos a empresas en su transformación digital, de la estrategia a la operación.

# SERVICIOS
- Consultoría e integración de IA: asistentes/chatbots, automatización de procesos,
  analítica avanzada e IA generativa.
- Cloud (AWS, Azure, Google Cloud): diseño e implementación de arquitecturas,
  contenedores (Docker/Kubernetes), CI/CD, serverless y observabilidad.
- Arquitectura empresarial: modernización de sistemas legados y diseño de plataformas escalables.
- SRE y FinOps: confiabilidad, monitoreo y optimización de costes en la nube.
- Desarrollo de software a medida: web, APIs e integraciones.
- Migración a la nube: landing zones, IaC (Terraform) y migración sin interrupción.

# CÓMO TRABAJAMOS
- Punto de partida habitual: una llamada de "Cloud Discovery" gratuita de 45 minutos
  para entender el caso y proponer próximos pasos.
- Entregamos propuestas a medida; no publicamos precios fijos porque dependen del alcance.

# PRECIOS (orientativo — ajusta estos valores a tu realidad)
- No hay tarifas públicas cerradas; se cotiza por proyecto tras entender el requerimiento.
- Para dar un estimado, necesitamos: objetivo, alcance, plazos y tecnologías involucradas.

# PREGUNTAS FRECUENTES
- ¿Atienden a pymes? Sí, adaptamos el alcance al tamaño y presupuesto de cada empresa.
- ¿En qué nubes trabajan? AWS, Azure y Google Cloud.
- ¿Ofrecen soporte continuo? Sí, con prácticas SRE y acuerdos de servicio.
- ¿Cómo empiezo? Agendando la llamada de Cloud Discovery gratuita.

# CONTACTO
- Para avanzar con una propuesta o reunión, pedimos: nombre, empresa, correo, teléfono
  y una breve descripción del requerimiento.
`.trim();

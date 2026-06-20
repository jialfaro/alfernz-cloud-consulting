const { getConfig } = require('../lib/config');
const { jsonResponse } = require('../lib/response');

exports.getContent = async (event) => {
  try {
    const config = getConfig();
    const section = event.pathParameters?.section;

    if (!section || section === 'all') {
      return jsonResponse(200, { stage: config.stage, data: config.sections });
    }

    const data = config.sections[section];
    if (!data) {
      return jsonResponse(404, { error: `No existe contenido para ${section}` });
    }

    return jsonResponse(200, { stage: config.stage, section, data });
  } catch (error) {
    console.error('getContent error', error);
    return jsonResponse(500, { error: 'No pudimos recuperar el contenido solicitado.' });
  }
};

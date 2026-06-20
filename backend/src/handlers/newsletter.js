const crypto = require('node:crypto');
const { PutCommand, DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { jsonResponse } = require('../lib/response');

const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}));

exports.submitNewsletter = async (event) => {
  try {
    const data = JSON.parse(event.body || '{}');
    const { email } = data;

    if (!email) {
      return jsonResponse(400, { error: 'Debes enviar tu correo electrónico.' });
    }

    const item = {
      id: crypto.randomUUID(),
      email,
      stage: process.env.SITE_STAGE,
      subscribedAt: new Date().toISOString()
    };

    await dynamo.send(new PutCommand({
      TableName: process.env.NEWSLETTER_TABLE,
      Item: item
    }));

    return jsonResponse(200, { message: 'Suscripción registrada con éxito.', id: item.id });
  } catch (error) {
    console.error('submitNewsletter error', error);
    return jsonResponse(500, { error: 'No pudimos procesar tu suscripción.' });
  }
};

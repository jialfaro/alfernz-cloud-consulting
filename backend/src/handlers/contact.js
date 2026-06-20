const crypto = require('node:crypto');
const { PutCommand, DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { jsonResponse } = require('../lib/response');

const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}));

exports.submitContact = async (event) => {
  try {
    const data = JSON.parse(event.body || '{}');
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return jsonResponse(400, { error: 'Todos los campos son obligatorios.' });
    }

    const item = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      stage: process.env.SITE_STAGE,
      createdAt: new Date().toISOString()
    };

    await dynamo.send(new PutCommand({
      TableName: process.env.CONTACT_TABLE,
      Item: item
    }));

    return jsonResponse(200, { message: 'Tu mensaje fue registrado correctamente.', id: item.id });
  } catch (error) {
    console.error('submitContact error', error);
    return jsonResponse(500, { error: 'No pudimos procesar tu solicitud.' });
  }
};

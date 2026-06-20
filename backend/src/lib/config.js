const path = require('node:path');
const fs = require('node:fs');

const cache = {};

function loadConfig(stage = 'dev') {
  if (cache[stage]) {
    return cache[stage];
  }

  const file = path.join(__dirname, '..', 'config', `${stage}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(`No config file found for stage ${stage}`);
  }

  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  cache[stage] = data;
  return data;
}

exports.getConfig = () => loadConfig(process.env.SITE_STAGE || 'dev');

const express = require('express');
const cors = require('cors');
const path = require('node:path');
const fs = require('node:fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// Routes

// GET /api/content/:section -> Serves configuration parameters
app.get('/api/content/:section', (req, res) => {
  try {
    const { section } = req.params;
    const configPath = path.join(__dirname, '..', 'config', 'dev.json');
    if (!fs.existsSync(configPath)) {
      return res.status(404).json({ error: 'Configuración no encontrada.' });
    }
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    const data = config.sections[section];
    if (!data) {
      return res.status(404).json({ error: `Sección ${section} no encontrada.` });
    }
    return res.status(200).json(data);
  } catch (error) {
    console.error('[CONTENT SERVICE] Error:', error);
    return res.status(500).json({ error: 'Error al recuperar contenido.' });
  }
});

app.listen(PORT, () => {
  console.log(`[CONTENT SERVICE] running on http://localhost:${PORT}`);
});

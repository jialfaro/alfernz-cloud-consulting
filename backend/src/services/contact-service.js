const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/alfernz';

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('[CONTACT SERVICE] Connected to MongoDB.'))
  .catch((err) => console.error('[CONTACT SERVICE] MongoDB error:', err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', ContactSchema);

// Routes

// POST /api/contact -> Save submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).send('Error: Todos los campos son requeridos.');
    }
    const newContact = new Contact({ name, email, subject, message });
    await newContact.save();
    return res.status(200).send('OK');
  } catch (error) {
    console.error('[CONTACT SERVICE] Save Error:', error);
    return res.status(500).send('No pudimos guardar tu mensaje.');
  }
});

// GET /api/admin/contacts -> Retrieve all submissions
app.get('/api/admin/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json(contacts);
  } catch (error) {
    console.error('[CONTACT SERVICE] Get Error:', error);
    return res.status(500).json({ error: 'Error al recuperar contactos.' });
  }
});

// DELETE /api/admin/contacts/:id -> Delete a submission
app.delete('/api/admin/contacts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Contact.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Contacto eliminado.' });
  } catch (error) {
    console.error('[CONTACT SERVICE] Delete Error:', error);
    return res.status(500).json({ error: 'Error al eliminar contacto.' });
  }
});

app.listen(PORT, () => {
  console.log(`[CONTACT SERVICE] running on http://localhost:${PORT}`);
});

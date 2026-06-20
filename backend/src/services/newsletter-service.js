const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/alfernz';

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('[NEWSLETTER SERVICE] Connected to MongoDB.'))
  .catch((err) => console.error('[NEWSLETTER SERVICE] MongoDB error:', err));

// Schema
const SubscriptionSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now }
});

const Subscription = mongoose.model('Subscription', SubscriptionSchema);

// Routes

// POST /api/newsletter -> Save subscription
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).send('Error: El correo es requerido.');
    }
    const existing = await Subscription.findOne({ email });
    if (existing) {
      return res.status(200).send('OK');
    }
    const newSub = new Subscription({ email });
    await newSub.save();
    return res.status(200).send('OK');
  } catch (error) {
    console.error('[NEWSLETTER SERVICE] Save Error:', error);
    return res.status(500).send('No pudimos guardar tu suscripción.');
  }
});

// GET /api/admin/subscriptions -> Get all subscribers
app.get('/api/admin/subscriptions', async (req, res) => {
  try {
    const subscriptions = await Subscription.find().sort({ subscribedAt: -1 });
    return res.status(200).json(subscriptions);
  } catch (error) {
    console.error('[NEWSLETTER SERVICE] Get Error:', error);
    return res.status(500).json({ error: 'Error al recuperar suscripciones.' });
  }
});

// DELETE /api/admin/subscriptions/:id -> Remove a subscriber
app.delete('/api/admin/subscriptions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Subscription.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Suscripción eliminada.' });
  } catch (error) {
    console.error('[NEWSLETTER SERVICE] Delete Error:', error);
    return res.status(500).json({ error: 'Error al eliminar suscripción.' });
  }
});

app.listen(PORT, () => {
  console.log(`[NEWSLETTER SERVICE] running on http://localhost:${PORT}`);
});

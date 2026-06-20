const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Logging Middleware
app.use((req, res, next) => {
  console.log(`[API GATEWAY] ${req.method} ${req.originalUrl}`);
  next();
});

// Route mappings to Microservices
const CONTACT_SERVICE_URL = process.env.CONTACT_SERVICE_URL || 'http://localhost:3001';
const NEWSLETTER_SERVICE_URL = process.env.NEWSLETTER_SERVICE_URL || 'http://localhost:3002';
const CONTENT_SERVICE_URL = process.env.CONTENT_SERVICE_URL || 'http://localhost:3003';
const CHAT_SERVICE_URL = process.env.CHAT_SERVICE_URL || 'http://localhost:3004';

// 1. Contact Form Submissions & Admin Submissions Routing
app.use('/api/contact', proxy(CONTACT_SERVICE_URL, {
  proxyReqPathResolver: () => '/api/contact'
}));
app.use('/api/admin/contacts', proxy(CONTACT_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    // If deleting, append ID: /api/admin/contacts/:id
    return req.url ? `/api/admin/contacts${req.url}` : '/api/admin/contacts';
  }
}));

// 2. Newsletter Subscriptions Routing
app.use('/api/newsletter', proxy(NEWSLETTER_SERVICE_URL, {
  proxyReqPathResolver: () => '/api/newsletter'
}));
app.use('/api/admin/subscriptions', proxy(NEWSLETTER_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return req.url ? `/api/admin/subscriptions${req.url}` : '/api/admin/subscriptions';
  }
}));

// 3. Content Routing
app.use('/api/content', proxy(CONTENT_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return req.url ? `/api/content${req.url}` : '/api/content';
  }
}));

// 4. AI Chat Service Routing
app.use('/api/chat', proxy(CHAT_SERVICE_URL, {
  proxyReqPathResolver: () => '/api/chat'
}));

// Simple Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'API Gateway is healthy' });
});

app.listen(PORT, () => {
  console.log(`[API GATEWAY] running on http://localhost:${PORT}`);
});

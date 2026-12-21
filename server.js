const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Simple in-memory rate limit (per IP)
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const max = 6;
  const entry = hits.get(ip) || [];
  const recent = entry.filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > max;
}

function saveMessage(payload) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  let list = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
      list = JSON.parse(raw);
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }
  }
  list.push(payload);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

app.post('/api/contact', (req, res) => {
  const ip = req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({ message: 'Trop de tentatives. Réessaie dans quelques minutes.' });
  }

  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim();
  const message = String(req.body?.message || '').trim();
  const website = String(req.body?.website || '').trim(); // honeypot

  // Honeypot: bots fill this hidden field
  if (website) {
    return res.json({ message: `Merci ${name || ''}! Ton message a bien été reçu.`.trim() });
  }

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Merci de remplir tous les champs.' });
  }
  if (name.length > 80 || email.length > 120 || message.length > 2000) {
    return res.status(400).json({ message: 'Message trop long. Merci de raccourcir.' });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return res.status(400).json({ message: 'Adresse email invalide.' });
  }

  const payload = { name, email, message, at: new Date().toISOString(), ip };
  console.log('Nouveau message:', { name, email, at: payload.at });

  try {
    saveMessage(payload);
  } catch (err) {
    console.error('Erreur sauvegarde message:', err);
    // Still return success-like? better report error
    return res.status(500).json({ message: 'Erreur serveur. Réessaie plus tard.' });
  }

  res.json({ message: `Merci ${name}, ton message a bien été reçu ! Nous te répondrons vite.` });
});

app.listen(PORT, () => {
  console.log(`NovaLabsClan site lancé sur http://localhost:${PORT}`);
});

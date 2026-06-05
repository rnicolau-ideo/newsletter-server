const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory store — resets on server restart (fine for weekly use)
let data = {
  omni: null,
  digital: null,
  ai: null
};

// Save a stream update
app.post('/save', (req, res) => {
  const { stream, name, bullets, next } = req.body;
  if (!stream || !bullets) return res.status(400).json({ error: 'Missing stream or bullets' });
  data[stream] = {
    name: name || 'Unknown',
    bullets,
    next: next || '',
    savedAt: new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  };
  res.json({ ok: true });
});

// Get all stream updates
app.get('/data', (req, res) => {
  res.json(data);
});

// Clear all data
app.post('/clear', (req, res) => {
  data = { omni: null, digital: null, ai: null };
  res.json({ ok: true });
});

// Reset a single stream
app.post('/reset', (req, res) => {
  const { stream } = req.body;
  if (!stream || !data.hasOwnProperty(stream)) return res.status(400).json({ error: 'Invalid stream' });
  data[stream] = null;
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

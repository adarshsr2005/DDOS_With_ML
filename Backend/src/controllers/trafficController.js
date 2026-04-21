const db        = require('../config/db');
const mlService = require('../services/mlService');

// POST /api/traffic/analyze
async function analyze(req, res) {
  try {
    const features = req.body;
    const result   = await mlService.predict(features);

    // Persist to SQLite
    const stmt = db.prepare(`
      INSERT INTO traffic_logs (label, confidence, is_attack, flow_bytes, syn_flags)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(
      result.label,
      result.confidence,
      result.is_attack ? 1 : 0,
      features.flowBytesPerSec,
      features.synFlagCount
    );

    res.json(result);
  } catch (err) {
    console.error('Prediction error:', err.message);
    res.status(500).json({ error: 'ML service unavailable' });
  }
}

// GET /api/traffic/logs
function getLogs(req, res) {
  const rows = db.prepare(
    'SELECT * FROM traffic_logs ORDER BY id DESC LIMIT 50'
  ).all();
  res.json(rows);
}

// GET /api/traffic/stats
function getStats(req, res) {
  const total   = db.prepare('SELECT COUNT(*) as c FROM traffic_logs').get().c;
  const attacks = db.prepare('SELECT COUNT(*) as c FROM traffic_logs WHERE is_attack=1').get().c;
  res.json({ total, attacks, benign: total - attacks });
}

module.exports = { analyze, getLogs, getStats };
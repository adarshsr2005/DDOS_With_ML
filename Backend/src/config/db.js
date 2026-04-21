const Database = require('better-sqlite3');
const db = new Database('traffic.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS traffic_logs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    label       TEXT,
    confidence  REAL,
    is_attack   INTEGER,
    flow_bytes  REAL,
    syn_flags   REAL,
    timestamp   TEXT DEFAULT (datetime('now'))
  )
`);

module.exports = db;
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./system.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS homework (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_name TEXT NOT NULL,
      comment TEXT,
      file_path TEXT,
      score INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
});

module.exports = db;

import Database from 'better-sqlite3';
import path from 'node:path';

const DB_PATH = path.join(process.cwd(), 'db', 'database.sqlite');

export function getDb() {
  if (!globalThis.__zenMoneyDb) {
    const db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema(db);
    seedCategories(db);
    globalThis.__zenMoneyDb = db;
  }
  return globalThis.__zenMoneyDb;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      comment TEXT,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `);
}

function seedCategories(db) {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get();
  if (count > 0) return;

  const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
  insert.run('Еда', 'expense');
  insert.run('Зарплата', 'income');
  insert.run('Транспорт', 'expense');
}
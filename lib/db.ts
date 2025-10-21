import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'wineclub.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
export function initDatabase() {
  // Members table
  db.exec(`
    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Events table
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      region TEXT NOT NULL,
      date DATETIME NOT NULL,
      location TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Wines table
  db.exec(`
    CREATE TABLE IF NOT EXISTS wines (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      winery TEXT,
      vintage TEXT,
      varietal TEXT,
      description TEXT,
      event_id TEXT NOT NULL,
      FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
    )
  `);

  // Event registrations table
  db.exec(`
    CREATE TABLE IF NOT EXISTS event_registrations (
      id TEXT PRIMARY KEY,
      member_id TEXT NOT NULL,
      event_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
      FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
      UNIQUE(member_id, event_id)
    )
  `);

  // Tasting notes table
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasting_notes (
      id TEXT PRIMARY KEY,
      notes TEXT NOT NULL,
      rating INTEGER,
      member_id TEXT NOT NULL,
      wine_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
      FOREIGN KEY (wine_id) REFERENCES wines(id) ON DELETE CASCADE,
      UNIQUE(member_id, wine_id)
    )
  `);
}

// Generate a simple unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export default db;

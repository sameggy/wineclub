import { sql } from '@vercel/postgres';

export async function createTables() {
  try {
    // Members table with authentication
    await sql`
      CREATE TABLE IF NOT EXISTS members (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Events table
    await sql`
      CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        region TEXT NOT NULL,
        date TIMESTAMP NOT NULL,
        location TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Wines table
    await sql`
      CREATE TABLE IF NOT EXISTS wines (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        winery TEXT,
        vintage TEXT,
        varietal TEXT,
        description TEXT,
        event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE
      )
    `;

    // Event registrations table
    await sql`
      CREATE TABLE IF NOT EXISTS event_registrations (
        id TEXT PRIMARY KEY,
        member_id TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
        event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(member_id, event_id)
      )
    `;

    // Tasting notes table
    await sql`
      CREATE TABLE IF NOT EXISTS tasting_notes (
        id TEXT PRIMARY KEY,
        notes TEXT NOT NULL,
        rating INTEGER,
        member_id TEXT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
        wine_id TEXT NOT NULL REFERENCES wines(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(member_id, wine_id)
      )
    `;

    console.log('Tables created successfully!');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
}

// Generate a simple unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export { sql };

import { NextResponse } from 'next/server';
import db, { generateId } from '@/lib/db';
import { TastingNote } from '@/lib/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId');
    const wineId = searchParams.get('wineId');

    if (!memberId || !wineId) {
      return NextResponse.json({ error: 'Member ID and Wine ID are required' }, { status: 400 });
    }

    const note = db.prepare(`
      SELECT * FROM tasting_notes WHERE member_id = ? AND wine_id = ?
    `).get(memberId, wineId) as TastingNote | undefined;

    return NextResponse.json(note || null);
  } catch (error) {
    console.error('Error fetching tasting note:', error);
    return NextResponse.json({ error: 'Failed to fetch tasting note' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { memberId, wineId, notes, rating } = await request.json();

    if (!memberId || !wineId || !notes) {
      return NextResponse.json(
        { error: 'Member ID, Wine ID, and notes are required' },
        { status: 400 }
      );
    }

    // Check if note already exists
    const existing = db.prepare(`
      SELECT * FROM tasting_notes WHERE member_id = ? AND wine_id = ?
    `).get(memberId, wineId) as TastingNote | undefined;

    if (existing) {
      // Update existing note
      db.prepare(`
        UPDATE tasting_notes
        SET notes = ?, rating = ?, updated_at = CURRENT_TIMESTAMP
        WHERE member_id = ? AND wine_id = ?
      `).run(notes, rating || null, memberId, wineId);

      const updated = db.prepare(`
        SELECT * FROM tasting_notes WHERE member_id = ? AND wine_id = ?
      `).get(memberId, wineId) as TastingNote;

      return NextResponse.json(updated);
    } else {
      // Create new note
      const noteId = generateId();
      db.prepare(`
        INSERT INTO tasting_notes (id, member_id, wine_id, notes, rating)
        VALUES (?, ?, ?, ?, ?)
      `).run(noteId, memberId, wineId, notes, rating || null);

      const created = db.prepare(`
        SELECT * FROM tasting_notes WHERE id = ?
      `).get(noteId) as TastingNote;

      return NextResponse.json(created);
    }
  } catch (error) {
    console.error('Error saving tasting note:', error);
    return NextResponse.json({ error: 'Failed to save tasting note' }, { status: 500 });
  }
}

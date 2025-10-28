import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';
import { generateId } from '@/lib/db-postgres';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const wineId = searchParams.get('wineId');
    const memberId = session.user.id;

    if (!wineId) {
      return NextResponse.json({ error: 'Wine ID is required' }, { status: 400 });
    }

    const result = await sql`
      SELECT * FROM tasting_notes WHERE member_id = ${memberId} AND wine_id = ${wineId}
    `;

    return NextResponse.json(result.rows[0] || null);
  } catch (error) {
    console.error('Error fetching tasting note:', error);
    return NextResponse.json({ error: 'Failed to fetch tasting note' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { wineId, notes, rating } = await request.json();
    const memberId = session.user.id;

    if (!wineId || !notes) {
      return NextResponse.json(
        { error: 'Wine ID and notes are required' },
        { status: 400 }
      );
    }

    // Check if note already exists
    const existing = await sql`
      SELECT * FROM tasting_notes WHERE member_id = ${memberId} AND wine_id = ${wineId}
    `;

    if (existing.rows.length > 0) {
      // Update existing note
      await sql`
        UPDATE tasting_notes
        SET notes = ${notes}, rating = ${rating || null}, updated_at = CURRENT_TIMESTAMP
        WHERE member_id = ${memberId} AND wine_id = ${wineId}
      `;

      const updated = await sql`
        SELECT * FROM tasting_notes WHERE member_id = ${memberId} AND wine_id = ${wineId}
      `;

      return NextResponse.json(updated.rows[0]);
    } else {
      // Create new note
      const noteId = generateId();
      await sql`
        INSERT INTO tasting_notes (id, member_id, wine_id, notes, rating)
        VALUES (${noteId}, ${memberId}, ${wineId}, ${notes}, ${rating || null})
      `;

      const created = await sql`
        SELECT * FROM tasting_notes WHERE id = ${noteId}
      `;

      return NextResponse.json(created.rows[0]);
    }
  } catch (error) {
    console.error('Error saving tasting note:', error);
    return NextResponse.json({ error: 'Failed to save tasting note' }, { status: 500 });
  }
}

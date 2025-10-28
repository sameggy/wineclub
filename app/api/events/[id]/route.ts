import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    const memberId = session?.user?.id;

    // Get event details
    const eventResult = await sql`SELECT * FROM events WHERE id = ${id}`;
    const event = eventResult.rows[0];

    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    // Get wines for this event
    const winesResult = await sql`SELECT * FROM wines WHERE event_id = ${id}`;
    const wines = winesResult.rows;

    // If user is logged in, check if they're registered
    let registered = false;
    if (memberId) {
      const registrationResult = await sql`
        SELECT * FROM event_registrations WHERE member_id = ${memberId} AND event_id = ${id}
      `;
      registered = registrationResult.rows.length > 0;
    }

    return NextResponse.json({
      ...event,
      wines,
      registered,
    });
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json({ error: 'Failed to fetch event' }, { status: 500 });
  }
}

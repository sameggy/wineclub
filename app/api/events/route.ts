import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const memberId = session?.user?.id;

    // Get all events
    const eventsResult = await sql`
      SELECT * FROM events ORDER BY date ASC
    `;
    const events = eventsResult.rows;

    // If user is logged in, check which events they're registered for
    if (memberId) {
      const registrations = await sql`
        SELECT event_id FROM event_registrations WHERE member_id = ${memberId}
      `;

      const registeredEventIds = new Set(registrations.rows.map(r => r.event_id));

      const eventsWithRegistration = events.map(event => ({
        ...event,
        registered: registeredEventIds.has(event.id),
      }));

      return NextResponse.json(eventsWithRegistration);
    }

    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

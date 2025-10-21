import { NextResponse } from 'next/server';
import db, { initDatabase } from '@/lib/db';
import { Event } from '@/lib/types';

// Initialize database on first request
initDatabase();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId');

    // Get all events
    const events = db.prepare(`
      SELECT * FROM events ORDER BY date ASC
    `).all() as Event[];

    // If memberId is provided, check which events they're registered for
    if (memberId) {
      const registrations = db.prepare(`
        SELECT event_id FROM event_registrations WHERE member_id = ?
      `).all(memberId) as { event_id: string }[];

      const registeredEventIds = new Set(registrations.map(r => r.event_id));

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

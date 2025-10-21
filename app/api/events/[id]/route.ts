import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { Event, Wine } from '@/lib/types';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId');

    // Get event details
    const event = db.prepare('SELECT * FROM events WHERE id = ?').get(id) as Event | undefined;

    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    // Get wines for this event
    const wines = db.prepare('SELECT * FROM wines WHERE event_id = ?').all(id) as Wine[];

    // If memberId is provided, check if they're registered
    let registered = false;
    if (memberId) {
      const registration = db.prepare(`
        SELECT * FROM event_registrations WHERE member_id = ? AND event_id = ?
      `).get(memberId, id);
      registered = !!registration;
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

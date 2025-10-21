import { NextResponse } from 'next/server';
import db, { generateId } from '@/lib/db';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: eventId } = await params;
    const { memberId } = await request.json();

    if (!memberId) {
      return NextResponse.json({ error: 'Member ID is required' }, { status: 400 });
    }

    // Check if already registered
    const existing = db.prepare(`
      SELECT * FROM event_registrations WHERE member_id = ? AND event_id = ?
    `).get(memberId, eventId);

    if (existing) {
      return NextResponse.json({ error: 'Already registered for this event' }, { status: 400 });
    }

    // Register for event
    const registrationId = generateId();
    db.prepare(`
      INSERT INTO event_registrations (id, member_id, event_id)
      VALUES (?, ?, ?)
    `).run(registrationId, memberId, eventId);

    return NextResponse.json({ success: true, id: registrationId });
  } catch (error) {
    console.error('Error registering for event:', error);
    return NextResponse.json({ error: 'Failed to register for event' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: eventId } = await params;
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId');

    if (!memberId) {
      return NextResponse.json({ error: 'Member ID is required' }, { status: 400 });
    }

    // Unregister from event
    db.prepare(`
      DELETE FROM event_registrations WHERE member_id = ? AND event_id = ?
    `).run(memberId, eventId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error unregistering from event:', error);
    return NextResponse.json({ error: 'Failed to unregister from event' }, { status: 500 });
  }
}

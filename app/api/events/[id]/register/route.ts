import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';
import { generateId } from '@/lib/db-postgres';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: eventId } = await params;
    const memberId = session.user.id;

    // Check if already registered
    const existing = await sql`
      SELECT * FROM event_registrations WHERE member_id = ${memberId} AND event_id = ${eventId}
    `;

    if (existing.rows.length > 0) {
      return NextResponse.json({ error: 'Already registered for this event' }, { status: 400 });
    }

    // Register for event
    const registrationId = generateId();
    await sql`
      INSERT INTO event_registrations (id, member_id, event_id)
      VALUES (${registrationId}, ${memberId}, ${eventId})
    `;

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
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id: eventId } = await params;
    const memberId = session.user.id;

    // Unregister from event
    await sql`
      DELETE FROM event_registrations WHERE member_id = ${memberId} AND event_id = ${eventId}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error unregistering from event:', error);
    return NextResponse.json({ error: 'Failed to unregister from event' }, { status: 500 });
  }
}

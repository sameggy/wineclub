import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { Member } from '@/lib/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (email) {
      const member = db.prepare('SELECT * FROM members WHERE email = ?').get(email) as Member | undefined;
      return NextResponse.json(member || null);
    }

    const members = db.prepare('SELECT * FROM members').all() as Member[];
    return NextResponse.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (email) {
      const result = await sql`
        SELECT id, name, email, created_at FROM members WHERE email = ${email}
      `;
      return NextResponse.json(result.rows[0] || null);
    }

    // Return all members (without passwords)
    const result = await sql`
      SELECT id, name, email, created_at FROM members
    `;
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}

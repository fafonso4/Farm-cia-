import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { posts } from '@/db/schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId = 1, content = null, mediaUrl = null, type = 'text' } = body;
    const [p] = await db.insert(posts).values({ userId, content, mediaUrl, type, isPublic: true }).returning();
    return NextResponse.json({ post: p });
  } catch (err) {
    console.error('debug create post', err);
    return NextResponse.json({ error: 'failed' }, { status: 500 });
  }
}

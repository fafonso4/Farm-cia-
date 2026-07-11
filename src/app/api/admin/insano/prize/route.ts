import { NextResponse } from 'next/server';

declare global {
  var __INSANO_STORE__: any;
}

function ensureStore() {
  if (!globalThis.__INSANO_STORE__) globalThis.__INSANO_STORE__ = { posts: [] };
  return globalThis.__INSANO_STORE__;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { postId, amount } = body as any;
    const store = ensureStore();
    const post = store.posts.find((p: any) => p.id === postId);
    if (!post) return NextResponse.json({ ok: false, error: 'post not found' }, { status: 404 });
    const val = Number(amount || 0);
    if (val <= 0) return NextResponse.json({ ok: false, error: 'invalid amount' }, { status: 400 });
    post.monthlyPrize = val;
    return NextResponse.json({ ok: true, monthlyPrize: val });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

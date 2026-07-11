import { NextResponse } from 'next/server';

type Comment = { id: string; author: string; text: string; createdAt: string };
type Post = {
  id: string;
  author: string;
  avatar?: string | null;
  title: string;
  nhoxs: number;
  reacted?: boolean;
  votes: number;
  donations: number;
  comments: Comment[];
  featured?: boolean;
};

declare global {
  // keep a dev-time store on globalThis so data survives across requests during development
  var __INSANO_STORE__: { posts: Post[] } | undefined;
}

function ensureStore() {
  if (!globalThis.__INSANO_STORE__) {
    globalThis.__INSANO_STORE__ = {
      posts: [
        {
          id: 'p1', author: 'João Viral', avatar: null, title: 'Dica Insana pro algoritmo', nhoxs: 42, votes: 12, donations: 0,
          comments: [{ id: 'c1', author: 'Ana', text: 'Top! Vax', createdAt: new Date().toISOString() }]
        },
        { id: 'p2', author: 'CriadorX', avatar: null, title: 'Teste de viralização', nhoxs: 7, votes: 3, donations: 5, comments: [], featured: true }
      ]
    };
  }
  return globalThis.__INSANO_STORE__!;
}

export async function GET() {
  const store = ensureStore();
  return NextResponse.json({ posts: store.posts });
}

export async function POST(req: Request) {
  const store = ensureStore();
  try {
    const body = await req.json();
    // supports simple actions: comment, donate, toggleFeature, nhox, vote
    const { action, postId } = body as any;
    const post = store.posts.find(p => p.id === postId);
    if (!post) return NextResponse.json({ ok: false, error: 'post not found' }, { status: 404 });

    if (action === 'comment') {
      const text = String(body.text || '').trim();
      if (!text) return NextResponse.json({ ok: false, error: 'empty comment' }, { status: 400 });
      const c = { id: Math.random().toString(36).slice(2), author: body.author || 'Anon', text, createdAt: new Date().toISOString() };
      post.comments.unshift(c);
      return NextResponse.json({ ok: true, comment: c, comments: post.comments });
    }

    if (action === 'donate') {
      const amount = Number(body.amount || 0);
      if (amount <= 0) return NextResponse.json({ ok: false, error: 'invalid amount' }, { status: 400 });
      post.donations = (post.donations || 0) + amount;
      return NextResponse.json({ ok: true, donations: post.donations });
    }

    if (action === 'toggleFeatured') {
      post.featured = !post.featured;
      return NextResponse.json({ ok: true, featured: post.featured });
    }

    if (action === 'nhox') {
      const delta = body.delta === -1 ? -1 : 1;
      post.nhoxs = (post.nhoxs || 0) + delta;
      return NextResponse.json({ ok: true, nhoxs: post.nhoxs });
    }

    if (action === 'vote') {
      const delta = Number(body.delta || 0);
      post.votes = (post.votes || 0) + delta;
      return NextResponse.json({ ok: true, votes: post.votes });
    }

    return NextResponse.json({ ok: false, error: 'unknown action' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}

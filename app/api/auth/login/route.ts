import { NextResponse } from 'next/server';
import { encodeSession, SESSION_COOKIE } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email ?? '').trim().toLowerCase();
  const name  = String(body.name  ?? '').trim();
  const cafe  = String(body.cafe  ?? '').trim();
  if (!email || !name) {
    return NextResponse.json({ error: 'email + name required' }, { status: 400 });
  }
  const value = encodeSession({ email, name, cafe, ts: Date.now() });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, value, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}

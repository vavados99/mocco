import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface Body {
  lines: Array<{ sku: string; variant: string; qty: number; price_uah: number }>;
  total: number;
  method: 'delivery' | 'pickup';
  city?: string | null;
  address?: string;
  date?: string;
  name: string;
  cafe?: string;
  phone: string;
  email?: string;
  edrpou?: string;
  comment?: string;
}

export async function POST(req: Request) {
  const body = (await req.json()) as Body;
  const ref = `MOC-${Date.now().toString(36).toUpperCase()}`;

  // For MVP: log to server console. Email/Telegram integration in Plan 7.
  console.log('[QUOTE]', ref, JSON.stringify(body));

  return NextResponse.json({ ok: true, ref });
}

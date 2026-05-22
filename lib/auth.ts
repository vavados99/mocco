import { cookies } from 'next/headers';

const COOKIE = 'mocco_b2b_session';

export interface Session {
  email: string;
  name: string;
  cafe?: string;
  ts: number;
}

export function readSessionFromCookie(): Session | null {
  const c = cookies().get(COOKIE);
  if (!c?.value) return null;
  try {
    const json = Buffer.from(c.value, 'base64').toString('utf8');
    const parsed = JSON.parse(json) as Session;
    if (!parsed.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function encodeSession(s: Session): string {
  return Buffer.from(JSON.stringify(s), 'utf8').toString('base64');
}

export const SESSION_COOKIE = COOKIE;

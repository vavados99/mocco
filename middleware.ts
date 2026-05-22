import { NextResponse, type NextRequest } from 'next/server';

const PROTECTED = ['/b2b/dashboard', '/b2b/orders', '/b2b/saved-carts', '/b2b/profile'];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (!PROTECTED.some((p) => path.startsWith(p))) return NextResponse.next();
  const session = req.cookies.get('mocco_b2b_session');
  if (!session?.value) {
    const url = req.nextUrl.clone();
    url.pathname = '/b2b/login';
    url.searchParams.set('return', path);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/b2b/dashboard/:path*', '/b2b/orders/:path*', '/b2b/saved-carts/:path*', '/b2b/profile/:path*'],
};

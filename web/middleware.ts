import { NextResponse, type NextRequest } from 'next/server';

const PUBLIC = ['/', '/recuperar-senha'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const hasSession = req.cookies.has('access_token');

  const isPublic = PUBLIC.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`),
  );

  if (!hasSession && !isPublic) {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)'],
};

import { NextRequest, NextResponse } from 'next/server';

// Define the paths that require authentication
const protectedPaths = [
  '/dashboard',
  '/chat',
  '/library',
  '/quiz',
  '/reader',
  '/settings',
];

// Define the paths that are public (no auth required)
const publicPaths = [
  '/',
  '/login',
  '/signup',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if the path is protected
  const isProtectedPath = protectedPaths.some(path => 
    pathname === path || pathname.startsWith(`${path}/`)
  );
  
  // Check if the path is public
  const isPublicPath = publicPaths.some(path => 
    pathname === path || pathname.startsWith(`${path}/`)
  );

  // Special case for root path - always allow access regardless of auth status
  if (pathname === '/') {
    return NextResponse.next();
  }

  // Asset requests should pass through
  if (
    pathname.startsWith('/_next') || 
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Get authentication status from client-side cookies
  // This is a simplified check - in production you'd verify the token
  const hasAuthCookie = request.cookies.has('pulse.tokens');
    
  // Redirect to login if accessing protected path without authentication
  if (isProtectedPath && !hasAuthCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // Redirect to dashboard if accessing login/signup while authenticated
  if ((pathname === '/login' || pathname === '/signup') && hasAuthCookie) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - public files with extensions
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api).*)',
  ],
};
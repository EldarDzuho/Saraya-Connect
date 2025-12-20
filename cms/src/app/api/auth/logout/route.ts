import { NextResponse } from 'next/server';
import { createClearAuthCookieHeader } from '@/lib/auth';

export async function POST() {
  const response = NextResponse.json({ message: 'Logged out successfully' });
  response.headers.set('Set-Cookie', createClearAuthCookieHeader());
  return response;
}

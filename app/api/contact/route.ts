import {NextResponse} from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // In a real app you would send this to an email/service.
  console.log('Contact message received:', body);
  return NextResponse.json({ok: true});
}

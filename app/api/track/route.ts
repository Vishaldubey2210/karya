import { NextRequest, NextResponse } from 'next/server';
import { logWebsiteActivity } from '@/lib/crm-bridge';

// POST /api/track - Public website activity ingestion
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { page, action, visitorId, sessionId, email, phone, name, metadata } = body;

    if (!page || !action) {
      return NextResponse.json({ error: 'Page and action are required' }, { status: 400 });
    }

    const ipAddress =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      undefined;
    const userAgent = req.headers.get('user-agent') || undefined;
    const referrer = req.headers.get('referer') || undefined;

    const result = await logWebsiteActivity({
      page,
      action,
      visitorId,
      sessionId,
      email,
      phone,
      name,
      ipAddress,
      userAgent,
      referrer,
      metadata,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error tracking website activity:', error.message);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}


import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/footer - Get footer config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.footer || {});
  } catch (error) {
    console.error('Error fetching hotspot footer:', error);
    return NextResponse.json({ error: 'Failed to fetch hotspot footer' }, { status: 500 });
  }
}

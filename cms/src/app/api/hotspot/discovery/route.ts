import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/discovery - Get discovery config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.discovery || {});
  } catch (error) {
    console.error('Error fetching discovery config:', error);
    return NextResponse.json({ error: 'Failed to fetch discovery config' }, { status: 500 });
  }
}

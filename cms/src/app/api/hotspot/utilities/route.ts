import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/utilities - Get utilities config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.utilities || {});
  } catch (error) {
    console.error('Error fetching utilities config:', error);
    return NextResponse.json({ error: 'Failed to fetch utilities config' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/quick-fun - Get quick-fun config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.quickFun || {});
  } catch (error) {
    console.error('Error fetching quick-fun config:', error);
    return NextResponse.json({ error: 'Failed to fetch quick-fun config' }, { status: 500 });
  }
}

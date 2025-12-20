import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/blocks - Get all blocks config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.blocks || []);
  } catch (error) {
    console.error('Error fetching hotspot blocks:', error);
    return NextResponse.json({ error: 'Failed to fetch hotspot blocks' }, { status: 500 });
  }
}

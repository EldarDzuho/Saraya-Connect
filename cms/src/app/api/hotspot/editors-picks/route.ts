import { NextResponse } from 'next/server';
import { hotspotModel } from '@/lib/db/models/hotspot';

// GET /api/hotspot/editors-picks - Get editors picks config
export async function GET() {
  try {
    const config = await hotspotModel.getConfig();
    return NextResponse.json(config.editorsPicks || []);
  } catch (error) {
    console.error('Error fetching editors picks:', error);
    return NextResponse.json({ error: 'Failed to fetch editors picks' }, { status: 500 });
  }
}

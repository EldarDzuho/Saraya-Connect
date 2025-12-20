import { NextRequest, NextResponse } from 'next/server';
import * as sectionsModel from '@/lib/db/models/sections';
import { verifyAuth } from '@/lib/auth';

// PUT /api/sections/reorder - Reorder sections
export async function PUT(request: NextRequest) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await request.json();
    const { sections } = body;
    
    if (!sections || !Array.isArray(sections)) {
      return NextResponse.json({ error: 'Sections array is required' }, { status: 400 });
    }
    
    await sectionsModel.reorderSections(sections);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering sections:', error);
    return NextResponse.json({ error: 'Failed to reorder sections' }, { status: 500 });
  }
}

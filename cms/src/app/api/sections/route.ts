import { NextRequest, NextResponse } from 'next/server';
import * as sectionsModel from '@/lib/db/models/sections';
import { verifyAuth } from '@/lib/auth';

// GET /api/sections - Get all sections
export async function GET() {
  try {
    const sections = await sectionsModel.getAllSections();
    return NextResponse.json(sections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    return NextResponse.json({ error: 'Failed to fetch sections' }, { status: 500 });
  }
}

// POST /api/sections - Create a new section
export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await request.json();
    const { name, description, icon, image, slug, is_active, display_order } = body;
    
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    
    const section = await sectionsModel.createSection({
      name,
      description,
      icon,
      image,
      slug,
      is_active,
      display_order
    });
    
    return NextResponse.json(section, { status: 201 });
  } catch (error) {
    console.error('Error creating section:', error);
    return NextResponse.json({ error: 'Failed to create section' }, { status: 500 });
  }
}

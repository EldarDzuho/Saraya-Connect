import { NextRequest, NextResponse } from 'next/server';
import * as attractionsModel from '@/lib/db/models/attractions';
import { verifyAuth } from '@/lib/auth';

// GET /api/attractions - Get all attractions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = {
      section_id: searchParams.get('section_id') ? Number(searchParams.get('section_id')) : undefined,
      featured: searchParams.get('featured') === 'true' ? true : searchParams.get('featured') === 'false' ? false : undefined
    };
    
    const attractions = await attractionsModel.getAllAttractions(filters);
    return NextResponse.json(attractions);
  } catch (error) {
    console.error('Error fetching attractions:', error);
    return NextResponse.json({ error: 'Failed to fetch attractions' }, { status: 500 });
  }
}

// POST /api/attractions - Create a new attraction
export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await request.json();
    const {
      name,
      slug,
      description,
      address,
      location,
      working_hours,
      media,
      featured_location,
      category_ids,
      type_ids,
      section_ids,
      display_order
    } = body;
    
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    
    const attraction = await attractionsModel.createAttraction({
      name,
      slug,
      description,
      address,
      location,
      working_hours,
      media,
      featured_location,
      category_ids,
      type_ids,
      section_ids,
      display_order
    });
    
    return NextResponse.json(attraction, { status: 201 });
  } catch (error) {
    console.error('Error creating attraction:', error);
    return NextResponse.json({ error: 'Failed to create attraction' }, { status: 500 });
  }
}

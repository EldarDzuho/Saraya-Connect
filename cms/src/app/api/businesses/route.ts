import { NextRequest, NextResponse } from 'next/server';
import * as businessesModel from '@/lib/db/models/businesses';
import { verifyAuth } from '@/lib/auth';

// GET /api/businesses - Get all businesses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = {
      section_id: searchParams.get('section_id') ? Number(searchParams.get('section_id')) : undefined,
      featured: searchParams.get('featured') === 'true' ? true : searchParams.get('featured') === 'false' ? false : undefined
    };
    
    const businesses = await businessesModel.getAllBusinesses(filters);
    return NextResponse.json(businesses);
  } catch (error) {
    console.error('Error fetching businesses:', error);
    return NextResponse.json({ error: 'Failed to fetch businesses' }, { status: 500 });
  }
}

// POST /api/businesses - Create a new business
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
      telephone,
      email,
      website,
      working_hours,
      price_range,
      media,
      rating,
      featured_business,
      brand_id,
      category_ids,
      type_ids,
      section_ids,
      display_order
    } = body;
    
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    
    const business = await businessesModel.createBusiness({
      name,
      slug,
      description,
      address,
      location,
      telephone,
      email,
      website,
      working_hours,
      price_range,
      media,
      rating,
      featured_business,
      brand_id,
      category_ids,
      type_ids,
      section_ids,
      display_order
    });
    
    return NextResponse.json(business, { status: 201 });
  } catch (error) {
    console.error('Error creating business:', error);
    return NextResponse.json({ error: 'Failed to create business' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import * as attractionsModel from '@/lib/db/models/attractions';
import { verifyAuth } from '@/lib/auth';

// GET /api/attractions/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const attraction = await attractionsModel.getAttractionById(Number(id));
    
    if (!attraction) {
      return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
    }
    
    return NextResponse.json(attraction);
  } catch (error) {
    console.error('Error fetching attraction:', error);
    return NextResponse.json({ error: 'Failed to fetch attraction' }, { status: 500 });
  }
}

// PUT /api/attractions/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { id } = await params;
    const body = await request.json();
    
    const attraction = await attractionsModel.updateAttraction(Number(id), body);
    
    if (!attraction) {
      return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
    }
    
    return NextResponse.json(attraction);
  } catch (error) {
    console.error('Error updating attraction:', error);
    return NextResponse.json({ error: 'Failed to update attraction' }, { status: 500 });
  }
}

// DELETE /api/attractions/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { id } = await params;
    const deleted = await attractionsModel.deleteAttraction(Number(id));
    
    if (!deleted) {
      return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting attraction:', error);
    return NextResponse.json({ error: 'Failed to delete attraction' }, { status: 500 });
  }
}

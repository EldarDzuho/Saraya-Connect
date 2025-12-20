import { NextResponse } from 'next/server';
import * as businessesModel from '@/lib/db/models/businesses';
import * as attractionsModel from '@/lib/db/models/attractions';
import * as eventsModel from '@/lib/db/models/events';

// GET /api/content - Legacy endpoint for backward compatibility
export async function GET() {
  try {
    const [businesses, attractions, events] = await Promise.all([
      businessesModel.getAllBusinesses({}),
      attractionsModel.getAllAttractions({}),
      eventsModel.getAllEvents({})
    ]);
    
    return NextResponse.json({
      businesses,
      attractions,
      events
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 });
  }
}

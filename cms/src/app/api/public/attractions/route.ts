import { NextResponse } from 'next/server';
import * as attractionsModel from '@/lib/db/models/attractions';

export async function GET() {
  try {
    const attractions = await attractionsModel.getAllAttractions({});
    
    // Format for public API
    const publicAttractions = attractions.map((a: Record<string, unknown>) => {
      // Parse media field
      let images: string[] = [];
      if (a.media) {
        try {
          images = typeof a.media === 'string' ? JSON.parse(a.media) : a.media as string[];
          if (!Array.isArray(images)) images = [];
        } catch {
          images = [];
        }
      }
      
      return {
        id: a.id,
        name: a.name,
        slug: a.slug,
        description: a.description,
        address: a.address,
        location: a.location,
        images: images,
        featuredLocation: a.featured_location,
        categoryId: (a.categories as { name?: string; id?: number }[])?.[0]?.name || (a.categories as { id?: number }[])?.[0]?.id,
        categories: a.categories || [],
        sections: a.sections || [],
        working_hours: a.working_hours || a.workingHours || ''
      };
    });
    
    return NextResponse.json(publicAttractions);
  } catch (error) {
    console.error('Error fetching public attractions:', error);
    return NextResponse.json({ error: 'Failed to fetch attractions' }, { status: 500 });
  }
}

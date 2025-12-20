import { NextRequest, NextResponse } from 'next/server';
import * as businessesModel from '@/lib/db/models/businesses';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = {
      section_id: searchParams.get('section_id') ? Number(searchParams.get('section_id')) : undefined,
      featured: searchParams.get('featured') === 'true' ? true : searchParams.get('featured') === 'false' ? false : undefined
    };
    
    const businesses = await businessesModel.getAllBusinesses(filters);
    
    // Format for public consumption
    const publicBusinesses = businesses.map((b: Record<string, unknown>) => {
      // Parse media field
      let images: string[] = [];
      if (b.media) {
        try {
          images = typeof b.media === 'string' ? JSON.parse(b.media) : b.media as string[];
          if (!Array.isArray(images)) images = [];
        } catch {
          images = [];
        }
      }
      
      return {
        id: b.id,
        name: b.name,
        slug: b.slug,
        description: b.description || '',
        address: b.address || '',
        location: b.location || '',
        phone: b.telephone || b.phone,
        email: b.email,
        website: b.website,
        rating: b.rating || 0,
        workingHours: b.working_hours || '',
        working_hours: b.working_hours || '',
        priceRange: b.price_range,
        images: images,
        featuredBusiness: b.featured_business || false,
        featured_business: b.featured_business || false,
        brandId: b.brand_id,
        brand_id: b.brand_id,
        brandName: b.brand_name,
        brandSlug: b.brand_slug,
        categoryId: (b.categories as { name?: string; id?: number }[])?.[0]?.name || (b.categories as { id?: number }[])?.[0]?.id || '',
        parentCategoryId: (b.categories as { id?: number }[])?.[0]?.id,
        categories: b.categories || [],
        types: b.types || [],
        sections: b.sections || []
      };
    });
    
    return NextResponse.json(publicBusinesses);
  } catch (error) {
    console.error('Error fetching public businesses:', error);
    return NextResponse.json({ error: 'Failed to fetch businesses' }, { status: 500 });
  }
}

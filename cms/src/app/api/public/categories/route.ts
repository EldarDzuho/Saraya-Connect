import { NextRequest, NextResponse } from 'next/server';
import * as categoriesModel from '@/lib/db/models/categories';
import * as typesModel from '@/lib/db/models/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const showAll = searchParams.get('all') === 'true';
    
    const allCategories = await categoriesModel.getAllCategories();
    const types = await typesModel.getAllTypes();
    
    // Filter for featured or show all
    const categories = showAll 
      ? allCategories 
      : allCategories.filter((cat: { featured_category?: boolean }) => cat.featured_category === true);
    
    // Group types by category
    const categoriesWithTypes = categories.map((cat: { id: number; name: string; slug: string; description?: string; icon?: string; image?: string }) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      image: cat.image,
      coverImage: cat.image,
      subcategories: types
        .filter((t: { category_id?: number }) => t.category_id === cat.id)
        .map((t: { id: number; name: string; slug: string }) => ({
          id: t.id,
          name: t.name,
          slug: t.slug
        }))
    }));
    
    return NextResponse.json(categoriesWithTypes);
  } catch (error) {
    console.error('Error fetching public categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

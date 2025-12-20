import { NextRequest, NextResponse } from 'next/server';
import * as typesModel from '@/lib/db/models/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = {
      category_id: searchParams.get('category_id') ? Number(searchParams.get('category_id')) : undefined
    };
    const types = await typesModel.getAllTypes(filters);
    return NextResponse.json(types);
  } catch (error) {
    console.error('Error fetching public types:', error);
    return NextResponse.json({ error: 'Failed to fetch types' }, { status: 500 });
  }
}

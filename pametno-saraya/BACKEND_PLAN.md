# Backend Integration Plan for Pametno Saraya

## Overview

This document outlines the plan for integrating `pametno-saraya` with the existing `server-side` CMS backend.

---

## Current Architecture Analysis

### 1. How Client-Side Fetches Data

The `client-side` (Explore Sarajevo) fetches data from `server-side` via REST API:

```typescript
// client-side/app/lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// Example endpoints used:
- GET /api/public/businesses    → Fetch all businesses with categories, types, brands
- GET /api/public/categories    → Fetch categories with subcategories (types)
- GET /api/public/attractions   → Fetch attractions
- GET /api/public/events        → Fetch events with subevents
- GET /api/public/brands        → Fetch brands
- GET /api/public/types         → Fetch types (subcategories)
- GET /api/public/sections      → Fetch sections
- GET /api/public/subevents     → Fetch subevents
- GET /api/public/highlights    → Fetch highlights with filters
- GET /api/public/homepage-listing → Fetch featured items
```

### 2. Database Structure (Supabase)

Current tables for Explore Sarajevo:
- `businesses` - Main content items
- `brands` - Company/brand information
- `categories` - Main categories
- `types` - Subcategories/types
- `attractions` - Tourist attractions
- `events` / `sub_events` - Events system
- `sections` - Homepage sections
- Junction tables: `business_categories`, `business_types`, `category_types`, etc.

### 3. CMS Multi-Site Support

The CMS already supports 3 sites:
- **explore-sarajevo** - Businesses, attractions, events
- **hotspot** - Block sets, footer, editors picks, discovery
- **pametno-odabrano** - Tech products (routes defined but not fully implemented)

---

## Implementation Plan

### Phase 1: Database Migration

Create new tables with `pametno_` prefix to store Pametno Saraya data:

**Core Tables:**
1. `pametno_products` - Main product/article content
2. `pametno_brands` - Tech brands (Apple, Samsung, Sony, etc.)
3. `pametno_categories` - Product categories (Pametni uređaji, Snaga zvuka, etc.)
4. `pametno_tags` - Product tags (outdoor, eco, travel, etc.)
5. `pametno_collections` - Editorial collections (Urednički izbor, etc.)

**Junction Tables:**
6. `pametno_product_categories` - M2M products ↔ categories
7. `pametno_product_tags` - M2M products ↔ tags
8. `pametno_collection_products` - M2M collections ↔ products

**Settings:**
9. `pametno_settings` - Site settings (hero, featured sections, etc.)

### Phase 2: Server-Side API Endpoints

Add new public API endpoints in `server-side/server.js`:

```
GET /api/pametno/products          → All products
GET /api/pametno/products/:slug    → Single product by slug
GET /api/pametno/categories        → All categories
GET /api/pametno/categories/:slug  → Products by category
GET /api/pametno/brands            → All brands
GET /api/pametno/brands/:slug      → Products by brand
GET /api/pametno/tags              → All tags
GET /api/pametno/collections       → All collections
GET /api/pametno/collections/:slug → Single collection with products
GET /api/pametno/featured          → Featured/homepage products
GET /api/pametno/search            → Search products
```

### Phase 3: Server-Side Models

Create new model files in `server-side/db/models/`:
- `pametno-products.js`
- `pametno-brands.js`
- `pametno-categories.js`
- `pametno-collections.js`

### Phase 4: CMS Integration

The CMS already has routes defined for Pametno Odabrano:
- `/pametno/featured`
- `/pametno/smart-devices`
- `/pametno/power-of-sound`
- `/pametno/home-experiences`
- `/pametno/control-fingertips`
- `/pametno/capture-moment`
- `/pametno/visual-elegance`

We need to:
1. Implement React components in `server-side/src/pages/pametno/`
2. Add CRUD API endpoints for CMS editing

### Phase 5: Pametno-Saraya Integration

Update `pametno-saraya/app/lib/api.ts` to fetch from server-side:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003';

export async function getProducts() {
  const res = await fetch(`${API_BASE_URL}/api/pametno/products`, {
    next: { revalidate: 60 }
  });
  return res.json();
}
// ... etc
```

---

## Data Model Comparison

### Mock Data Structure (pametno-odabrano/mock/item.json)

```json
{
  "collection": { "id", "title", "subtitle", "intro", "background_image" },
  "categories": [{ "name", "text", "image" }],
  "brands": [{ "id", "name", "logo", "description", "marketplace_url", "founded", "headquarters", "values" }],
  "items": [{
    "id", "type", "category", "order", "title", "ranking_score", "tags",
    "published_at", "short_description", "long_description", "key_features",
    "specifications", "price", "currency", "image", "gallery", "company",
    "badges", "featured", "cta"
  }]
}
```

### Proposed Database Schema

Matches the mock data structure with normalized relations.

---

## Environment Variables Needed

For `pametno-saraya/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3003
```

For production:
```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

---

## Implementation Order

1. ✅ Create this plan document
2. 📋 Run database migration (pametno_tables.sql)
3. 🔧 Create server-side models
4. 🔧 Add public API endpoints
5. 🔧 Create CMS pages for content management
6. 🔧 Update pametno-saraya to fetch from API
7. 🧪 Test full integration

---

## Notes

- The existing CMS already handles file uploads to Supabase Storage
- Authentication system can be reused (JWT cookies)
- All tables use `pametno_` prefix to avoid conflicts with Explore Sarajevo tables
- Categories in Pametno match the mock data: Pametni uređaji, Snaga zvuka, Vizuelna Elegancija, Dom pun doživljaja, Uhvatite svaki trenutak, Kontrola na dohvat ruke

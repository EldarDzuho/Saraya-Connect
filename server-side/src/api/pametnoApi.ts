import httpClient from './httpClient';

export interface PametnoProduct {
  id: number;
  slug: string;
  title: string;
  short_description?: string;
  long_description?: string;
  image_url?: string;
  image_alt?: string;
  gallery?: string[];
  brand_id?: number;
  brand_name?: string;
  brand_slug?: string;
  brand_logo?: string;
  type?: string;
  key_features?: string[];
  specifications?: Record<string, string>;
  ranking_score?: number;
  display_order?: number;
  featured?: boolean;
  badges?: string[];
  price?: number;
  currency?: string;
  cta_url?: string;
  cta_text?: string;
  published_at?: string;
  is_published?: boolean;
  categories?: { id: number; name: string; slug: string }[];
  tags?: { id: number; name: string; slug: string }[];
  category_ids?: number[];
  tag_ids?: number[];
  created_at?: string;
  updated_at?: string;
}

export interface PametnoBrand {
  id: number;
  name: string;
  slug: string;
  logo?: string;
  logo_url?: string;
  description?: string;
  website_url?: string;
  marketplace_url?: string;
  founded?: string;
  headquarters?: string;
  values?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface PametnoCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  parent_id?: number | null;
  display_order?: number;
  is_active?: boolean;
  product_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface PametnoTag {
  id: number;
  name: string;
  slug: string;
  created_at?: string;
}

export interface PametnoCollection {
  id: number;
  name?: string;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  intro?: string;
  image_url?: string;
  background_image?: string;
  type?: string;
  is_active?: boolean;
  display_order?: number;
  product_count?: number;
  products?: PametnoProduct[];
  created_at?: string;
  updated_at?: string;
}

// Products API
export const pametnoProductsApi = {
  getAll: async (params?: { search?: string; featured?: boolean; brand_id?: number; category_id?: number }): Promise<PametnoProduct[]> => {
    return httpClient.get<PametnoProduct[]>('/api/pametno/products', { params });
  },

  getById: async (id: number): Promise<PametnoProduct> => {
    return httpClient.get<PametnoProduct>(`/api/pametno/products/${id}`);
  },

  create: async (data: Partial<PametnoProduct>): Promise<PametnoProduct> => {
    return httpClient.post<PametnoProduct>('/api/pametno/products', data);
  },

  update: async (id: number, data: Partial<PametnoProduct>): Promise<PametnoProduct> => {
    return httpClient.put<PametnoProduct>(`/api/pametno/products/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/products/${id}`);
  },
};

// Brands API
export const pametnoBrandsApi = {
  getAll: async (params?: { search?: string }): Promise<PametnoBrand[]> => {
    return httpClient.get<PametnoBrand[]>('/api/pametno/brands', { params });
  },

  getById: async (id: number): Promise<PametnoBrand> => {
    return httpClient.get<PametnoBrand>(`/api/pametno/brands/${id}`);
  },

  create: async (data: Partial<PametnoBrand>): Promise<PametnoBrand> => {
    return httpClient.post<PametnoBrand>('/api/pametno/brands', data);
  },

  update: async (id: number, data: Partial<PametnoBrand>): Promise<PametnoBrand> => {
    return httpClient.put<PametnoBrand>(`/api/pametno/brands/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/brands/${id}`);
  },
};

// Categories API
export const pametnoCategoriesApi = {
  getAll: async (params?: { search?: string }): Promise<PametnoCategory[]> => {
    return httpClient.get<PametnoCategory[]>('/api/pametno/categories', { params });
  },

  getById: async (id: number): Promise<PametnoCategory> => {
    return httpClient.get<PametnoCategory>(`/api/pametno/categories/${id}`);
  },

  create: async (data: Partial<PametnoCategory>): Promise<PametnoCategory> => {
    return httpClient.post<PametnoCategory>('/api/pametno/categories', data);
  },

  update: async (id: number, data: Partial<PametnoCategory>): Promise<PametnoCategory> => {
    return httpClient.put<PametnoCategory>(`/api/pametno/categories/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/categories/${id}`);
  },
};

// Tags API
export const pametnoTagsApi = {
  getAll: async (): Promise<PametnoTag[]> => {
    return httpClient.get<PametnoTag[]>('/api/pametno/tags');
  },

  create: async (data: Partial<PametnoTag>): Promise<PametnoTag> => {
    return httpClient.post<PametnoTag>('/api/pametno/tags', data);
  },

  update: async (id: number, data: Partial<PametnoTag>): Promise<PametnoTag> => {
    return httpClient.put<PametnoTag>(`/api/pametno/tags/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/tags/${id}`);
  },
};

// Collections API
export const pametnoCollectionsApi = {
  getAll: async (): Promise<PametnoCollection[]> => {
    return httpClient.get<PametnoCollection[]>('/api/pametno/collections');
  },

  getById: async (id: number): Promise<PametnoCollection> => {
    return httpClient.get<PametnoCollection>(`/api/pametno/collections/${id}`);
  },

  create: async (data: Partial<PametnoCollection>): Promise<PametnoCollection> => {
    return httpClient.post<PametnoCollection>('/api/pametno/collections', data);
  },

  update: async (id: number, data: Partial<PametnoCollection>): Promise<PametnoCollection> => {
    return httpClient.put<PametnoCollection>(`/api/pametno/collections/${id}`, data);
  },

  delete: async (id: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/collections/${id}`);
  },

  updateProducts: async (id: number, productIds: number[]): Promise<void> => {
    return httpClient.put<void>(`/api/pametno/collections/${id}/products`, { product_ids: productIds });
  },

  addProduct: async (collectionId: number, productId: number, position?: number): Promise<void> => {
    return httpClient.post<void>(`/api/pametno/collections/${collectionId}/products`, { product_id: productId, position });
  },

  removeProduct: async (collectionId: number, productId: number): Promise<void> => {
    return httpClient.delete<void>(`/api/pametno/collections/${collectionId}/products/${productId}`);
  },
};

export default {
  products: pametnoProductsApi,
  brands: pametnoBrandsApi,
  categories: pametnoCategoriesApi,
  tags: pametnoTagsApi,
  collections: pametnoCollectionsApi,
};

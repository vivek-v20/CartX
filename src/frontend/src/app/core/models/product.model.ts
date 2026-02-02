/**
 * Product list item used in catalog views.
 */
export interface ProductListItem {
  id: number;
  name: string;
  shortDescription?: string | null;
  price: number;
  compareAtPrice?: number | null;
  inStock: boolean;
  isFeatured: boolean;
  categoryId: number;
  categoryName: string;
  primaryImageUrl?: string | null;
}

/**
 * Detailed product, extends list item with full description and gallery.
 */
export interface ProductDetail extends ProductListItem {
  description: string;
  imageUrls: string[];
}

/**
 * Query parameters for products endpoint.
 */
export interface ProductQuery {
  pageNumber?: number;
  pageSize?: number;
  categoryId?: number | null;
  search?: string | null;
}

/**
 * Generic paged result wrapper.
 */
export interface PagedResult<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}


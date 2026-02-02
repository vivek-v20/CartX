import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ProductListItem,
  ProductDetail,
  ProductQuery,
  PagedResult,
  CategoryTree
} from '../models';

/**
 * Product Service
 *
 * Responsible for:
 * - Loading paginated product catalog
 * - Fetching single product details
 * - Loading category tree for navigation
 *
 * Demonstrates:
 * - Signals for local state (products, loading flags)
 * - Computed signals for derived values
 * - Basic HTTP query param handling
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  // Internal signals
  private readonly productsSignal = signal<PagedResult<ProductListItem> | null>(null);
  private readonly categoriesSignal = signal<CategoryTree[]>([]);
  private readonly loadingSignal = signal<boolean>(false);

  // Public read-only signals
  readonly products = this.productsSignal.asReadonly();
  readonly categories = this.categoriesSignal.asReadonly();
  readonly isLoading = this.loadingSignal.asReadonly();

  // Derived values
  readonly items = computed(() => this.productsSignal()?.items ?? []);
  readonly totalCount = computed(() => this.productsSignal()?.totalCount ?? 0);

  /**
   * Load products with optional filters.
   * Also updates internal signals for use in components.
   */
  loadProducts(query: ProductQuery): Observable<PagedResult<ProductListItem>> {
    this.loadingSignal.set(true);

    let params = new HttpParams();
    if (query.pageNumber) params = params.set('pageNumber', query.pageNumber);
    if (query.pageSize) params = params.set('pageSize', query.pageSize);
    if (query.categoryId) params = params.set('categoryId', query.categoryId);
    if (query.search) params = params.set('search', query.search);

    return this.http
      .get<PagedResult<ProductListItem>>(`${environment.apiUrl}/products`, { params })
      .pipe(
        tap(result => {
          this.productsSignal.set(result);
          this.loadingSignal.set(false);
        })
      );
  }

  /**
   * Get single product detail by id.
   */
  getProduct(id: number): Observable<ProductDetail> {
    return this.http.get<ProductDetail>(`${environment.apiUrl}/products/${id}`);
  }

  /**
   * Load category tree from API and cache in a signal.
   */
  loadCategories(): Observable<CategoryTree[]> {
    return this.http
      .get<CategoryTree[]>(`${environment.apiUrl}/categories`)
      .pipe(tap(categories => this.categoriesSignal.set(categories)));
  }
}


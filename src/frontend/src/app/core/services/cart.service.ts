import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CartSummary, CartItemRequest } from '../models';

/**
 * Cart Service
 *
 * Handles:
 * - Loading current user's cart
 * - Adding, updating, removing items
 * - Local cart state via Signals with computed totals
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);

  private readonly cartSignal = signal<CartSummary | null>(null);
  private readonly loadingSignal = signal<boolean>(false);

  readonly cart = this.cartSignal.asReadonly();
  readonly isLoading = this.loadingSignal.asReadonly();

  readonly items = computed(() => this.cartSignal()?.items ?? []);
  readonly totalItems = computed(() => this.cartSignal()?.totalItems ?? 0);
  readonly totalAmount = computed(() => this.cartSignal()?.totalAmount ?? 0);

  /**
   * Load current cart from API.
   */
  loadCart(): Observable<CartSummary> {
    this.loadingSignal.set(true);

    return this.http.get<CartSummary>(`${environment.apiUrl}/cart`).pipe(
      tap(summary => {
        this.cartSignal.set(summary);
        this.loadingSignal.set(false);
      })
    );
  }

  /**
   * Add an item to cart.
   */
  addItem(request: CartItemRequest): Observable<CartSummary> {
    this.loadingSignal.set(true);

    return this.http.post<CartSummary>(`${environment.apiUrl}/cart/items`, request).pipe(
      tap(summary => {
        this.cartSignal.set(summary);
        this.loadingSignal.set(false);
      })
    );
  }

  /**
   * Update quantity for a cart item.
   * Quantity &lt;= 0 will remove the item.
   */
  updateItem(cartItemId: number, quantity: number): Observable<CartSummary> {
    this.loadingSignal.set(true);

    const request: CartItemRequest = { productId: 0, quantity }; // productId ignored by backend

    return this.http
      .put<CartSummary>(`${environment.apiUrl}/cart/items/${cartItemId}`, request)
      .pipe(
        tap(summary => {
          this.cartSignal.set(summary);
          this.loadingSignal.set(false);
        })
      );
  }

  /**
   * Remove a cart item.
   */
  removeItem(cartItemId: number): Observable<CartSummary> {
    this.loadingSignal.set(true);

    return this.http
      .delete<CartSummary>(`${environment.apiUrl}/cart/items/${cartItemId}`)
      .pipe(
        tap(summary => {
          this.cartSignal.set(summary);
          this.loadingSignal.set(false);
        })
      );
  }
}


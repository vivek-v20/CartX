import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { authGuard } from '../../../core/guards/auth.guard';
import { ProductListItem, CategoryTree, CartItemRequest } from '../../../core/models';
import { AuthService } from '../../../core/services/auth.service';

/**
 * Product List Component
 *
 * Demonstrates:
 * - Standalone component with signals and @for/@if
 * - Simple catalog grid with search & category filter
 * - Integration with CartService to add items
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="catalog-container">
      <aside class="sidebar">
        <h3>Categories</h3>
        <button class="category-chip" [class.active]="!selectedCategoryId()" (click)="selectCategory(null)">
          All
        </button>
        <ng-container *ngIf="categories() as tree">
          <ul class="category-tree">
            @for (category of tree; track category.id) {
              <li>
                <button
                  class="category-chip"
                  [class.active]="selectedCategoryId() === category.id"
                  (click)="selectCategory(category.id)"
                >
                  {{ category.name }}
                </button>
                @if (category.children?.length) {
                  <ul class="category-children">
                    @for (child of category.children; track child.id) {
                      <li>
                        <button
                          class="category-chip child"
                          [class.active]="selectedCategoryId() === child.id"
                          (click)="selectCategory(child.id)"
                        >
                          {{ child.name }}
                        </button>
                      </li>
                    }
                  </ul>
                }
              </li>
            }
          </ul>
        </ng-container>
      </aside>

      <main class="catalog-main">
        <div class="catalog-header">
          <h2>Products</h2>
          <div class="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              [(ngModel)]="searchTerm"
              (ngModelChange)="onSearchChange()"
            />
          </div>
        </div>

        @if (productService.isLoading()) {
          <div class="loading">Loading products...</div>
        } @else if (!products().length) {
          <div class="empty-state">No products found.</div>
        } @else {
          <div class="product-grid">
            @for (product of products(); track product.id) {
              <article class="product-card">
                <div class="image-wrapper">
                  @if (product.primaryImageUrl) {
                    <img [src]="product.primaryImageUrl!" [alt]="product.name" />
                  } @else {
                    <div class="image-placeholder">{{ product.name[0] }}</div>
                  }
                  @if (!product.inStock) {
                    <span class="badge out-of-stock">Out of stock</span>
                  } @else if (product.isFeatured) {
                    <span class="badge featured">Featured</span>
                  }
                </div>

                <div class="product-info">
                  <h3>{{ product.name }}</h3>
                  <p class="category">{{ product.categoryName }}</p>
                  <p class="description">
                    {{ product.shortDescription || 'No description provided.' }}
                  </p>

                  <div class="price-row">
                    <span class="price">\${{ product.price | number: '1.2-2' }}</span>
                    @if (product.compareAtPrice && product.compareAtPrice > product.price) {
                      <span class="compare-at">
                        \${{ product.compareAtPrice | number: '1.2-2' }}
                      </span>
                    }
                  </div>
                </div>

                <div class="card-actions">
                  <button
                    class="btn-primary"
                    [disabled]="!product.inStock || cartService.isLoading()"
                    (click)="addToCart(product)"
                  >
                    @if (!authService.isAuthenticated()) {
                      Add to cart (login required)
                    } @else {
                      Add to cart
                    }
                  </button>
                </div>
              </article>
            }
          </div>
        }
      </main>
    </div>
  `,
  styles: [
    `
      .catalog-container {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        gap: 24px;
        padding: 24px;
      }

      .sidebar {
        background: #f7f7fb;
        border-radius: 12px;
        padding: 16px;
      }

      .sidebar h3 {
        margin-top: 0;
        margin-bottom: 12px;
        font-size: 18px;
      }

      .category-tree,
      .category-children {
        list-style: none;
        padding-left: 0;
        margin: 0;
      }

      .category-children {
        margin-left: 12px;
      }

      .category-chip {
        display: inline-block;
        margin: 4px 0;
        padding: 6px 10px;
        border-radius: 999px;
        border: 1px solid #ddd;
        background: white;
        font-size: 13px;
        cursor: pointer;
      }

      .category-chip.child {
        font-size: 12px;
      }

      .category-chip.active {
        background: #667eea;
        color: white;
        border-color: #667eea;
      }

      .catalog-main {
        background: white;
        border-radius: 12px;
        padding: 20px;
      }

      .catalog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }

      .search-bar input {
        padding: 8px 12px;
        border-radius: 999px;
        border: 1px solid #ddd;
        min-width: 220px;
      }

      .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 16px;
      }

      .product-card {
        border-radius: 12px;
        background: #fafafa;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .image-wrapper {
        position: relative;
        padding-top: 60%;
        background: #e6e6f0;
      }

      .image-wrapper img,
      .image-placeholder {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        font-weight: 600;
        color: #667eea;
      }

      .badge {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 4px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
        color: white;
      }

      .badge.featured {
        background: #f59e0b;
      }

      .badge.out-of-stock {
        background: #ef4444;
      }

      .product-info {
        padding: 12px;
      }

      .product-info h3 {
        margin: 0 0 4px;
        font-size: 16px;
      }

      .category {
        margin: 0 0 8px;
        font-size: 12px;
        color: #666;
      }

      .description {
        margin: 0 0 8px;
        font-size: 13px;
        color: #444;
      }

      .price-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }

      .price {
        font-size: 16px;
        font-weight: 600;
      }

      .compare-at {
        font-size: 13px;
        color: #999;
        text-decoration: line-through;
      }

      .card-actions {
        padding: 12px;
        margin-top: auto;
      }

      .btn-primary {
        width: 100%;
        padding: 8px 12px;
        border-radius: 999px;
        border: none;
        background: #667eea;
        color: white;
        font-size: 14px;
        cursor: pointer;
      }

      .btn-primary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .loading,
      .empty-state {
        padding: 24px;
        text-align: center;
        color: #666;
      }

      @media (max-width: 900px) {
        .catalog-container {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class ProductListComponent implements OnInit {
  protected readonly productService = inject(ProductService);
  protected readonly cartService = inject(CartService);
  protected readonly authService = inject(AuthService);

  protected readonly products = this.productService.items;
  protected readonly categories = this.productService.categories;

  protected selectedCategoryId = signal<number | null>(null);
  protected searchTerm = '';

  ngOnInit(): void {
    this.productService.loadCategories().subscribe();
    this.loadProducts();
  }

  protected selectCategory(id: number | null): void {
    this.selectedCategoryId.set(id);
    this.loadProducts();
  }

  protected onSearchChange(): void {
    this.loadProducts();
  }

  protected addToCart(product: ProductListItem): void {
    if (!this.authService.isAuthenticated()) {
      return;
    }

    const request: CartItemRequest = {
      productId: product.id,
      quantity: 1
    };

    this.cartService.addItem(request).subscribe();
  }

  private loadProducts(): void {
    this.productService
      .loadProducts({
        pageNumber: 1,
        pageSize: 20,
        categoryId: this.selectedCategoryId(),
        search: this.searchTerm || null
      })
      .subscribe();
  }
}


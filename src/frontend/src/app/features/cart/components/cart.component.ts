import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { CartItem } from '../../../core/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-container">
      <h2>Your Cart</h2>

      @if (cartService.isLoading()) {
        <p>Loading cart...</p>
      } @else if (!items().length) {
        <p>Your cart is empty.</p>
      } @else {
        <div class="cart-grid">
          <div class="cart-items">
            @for (item of items(); track item.id) {
              <div class="cart-item">
                <div class="thumb">
                  @if (item.imageUrl) {
                    <img [src]="item.imageUrl!" [alt]="item.productName" />
                  } @else {
                    <div class="placeholder">{{ item.productName[0] }}</div>
                  }
                </div>
                <div class="details">
                  <h3>{{ item.productName }}</h3>
                  <p>\${{ item.unitPrice | number: '1.2-2' }}</p>
                  <div class="quantity">
                    <button (click)="updateQuantity(item, item.quantity - 1)">-</button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="updateQuantity(item, item.quantity + 1)">+</button>
                    <button class="remove" (click)="remove(item)">Remove</button>
                  </div>
                </div>
                <div class="subtotal">
                  \${{ item.subTotal | number: '1.2-2' }}
                </div>
              </div>
            }
          </div>

          <aside class="summary">
            <h3>Summary</h3>
            <p>Items: {{ cartService.totalItems() }}</p>
            <p>Total: \${{ cartService.totalAmount() | number: '1.2-2' }}</p>
          </aside>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .cart-container {
        padding: 24px;
      }

      .cart-grid {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr);
        gap: 24px;
      }

      .cart-item {
        display: grid;
        grid-template-columns: 80px minmax(0, 1fr) 100px;
        gap: 12px;
        padding: 12px;
        border-radius: 8px;
        background: #fafafa;
        margin-bottom: 8px;
      }

      .thumb img,
      .thumb .placeholder {
        width: 80px;
        height: 80px;
        border-radius: 8px;
        object-fit: cover;
        background: #e0e0f0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        color: #667eea;
      }

      .quantity {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .quantity button {
        width: 28px;
        height: 28px;
        border-radius: 999px;
        border: 1px solid #ddd;
        background: white;
        cursor: pointer;
      }

      .quantity .remove {
        border-radius: 4px;
        padding: 4px 8px;
        border-color: #ef4444;
        color: #ef4444;
      }

      .summary {
        border-radius: 12px;
        padding: 16px;
        background: #f7f7fb;
      }

      @media (max-width: 900px) {
        .cart-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class CartComponent implements OnInit {
  protected readonly cartService = inject(CartService);
  protected readonly items = this.cartService.items;

  ngOnInit(): void {
    this.cartService.loadCart().subscribe();
  }

  protected updateQuantity(item: CartItem, quantity: number): void {
    this.cartService.updateItem(item.id, quantity).subscribe();
  }

  protected remove(item: CartItem): void {
    this.cartService.removeItem(item.id).subscribe();
  }
}


/**
 * Cart item as returned from the API.
 */
export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  subTotal: number;
  imageUrl?: string | null;
}

/**
 * Cart summary for current user.
 */
export interface CartSummary {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

/**
 * Request payload for adding/updating a cart item.
 */
export interface CartItemRequest {
  productId: number;
  quantity: number;
}


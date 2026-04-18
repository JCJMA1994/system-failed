import { map, computed, atom } from 'nanostores';
import type { CartItem } from '@/core/entities/CartItem';
import type { Product } from '@/core/entities/Product';

// ─── State atoms ───────────────────────────────────────────────
/** Cart items keyed by productId */
export const $cart = map<Record<string, CartItem>>({});

/** Whether the mini-cart panel is open */
export const $isCartOpen = atom(false);

/** Whether the checkout overlay is open */
export const $isCheckoutOpen = atom(false);

// ─── Computed stores ───────────────────────────────────────────
/** Cart items as a flat array */
export const $cartItems = computed($cart, (cart) =>
  Object.values(cart)
);

/** Total number of items in the cart */
export const $cartCount = computed($cart, (cart) =>
  Object.values(cart).reduce((sum, item) => sum + item.qty, 0)
);

/** Total price of all items in the cart */
export const $cartTotal = computed($cart, (cart) =>
  Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0)
);

// ─── Actions (pure exported functions) ─────────────────────────
export function addCartItem(product: Product): void {
  const current = $cart.get();
  const existing = current[product.id];

  if (existing) {
    $cart.setKey(product.id, {
      ...existing,
      qty: existing.qty + 1,
    });
  } else {
    $cart.setKey(product.id, {
      productId: product.id,
      name: product.name,
      sku: product.sku,
      price: product.price,
      qty: 1,
      visual: product.visual,
    });
  }
}

export function removeCartItem(productId: string): void {
  const current = { ...$cart.get() };
  delete current[productId];
  $cart.set(current);
}

export function updateQuantity(productId: string, qty: number): void {
  if (qty <= 0) {
    removeCartItem(productId);
    return;
  }
  const current = $cart.get();
  const existing = current[productId];
  if (existing) {
    $cart.setKey(productId, { ...existing, qty });
  }
}

export function toggleCart(): void {
  $isCartOpen.set(!$isCartOpen.get());
}

export function openCart(): void {
  $isCartOpen.set(true);
}

export function closeCart(): void {
  $isCartOpen.set(false);
}

export function openCheckout(): void {
  $isCheckoutOpen.set(true);
  $isCartOpen.set(false);
}

export function closeCheckout(): void {
  $isCheckoutOpen.set(false);
}

export function clearCart(): void {
  $cart.set({});
  $isCartOpen.set(false);
  $isCheckoutOpen.set(false);
}

/** Format price for display */
export function formatPrice(amount: number): string {
  return '$' + amount.toLocaleString('en-US');
}

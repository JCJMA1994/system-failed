import { useStore } from '@nanostores/react';
import { $cartCount, toggleCart } from '@/application/stores/cartStore';

export default function CartBadge() {
  const count = useStore($cartCount);

  return (
    <button
      className="tool-btn cart-btn"
      onClick={() => {
        if (count === 0) {
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        toggleCart();
      }}
      aria-label="Toggle cart"
    >
      <span>Cart</span>
      <span className="cart-badge">{count}</span>
    </button>
  );
}

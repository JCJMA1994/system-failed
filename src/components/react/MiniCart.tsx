import { useStore } from '@nanostores/react';
import {
  $cartItems,
  $cartCount,
  $cartTotal,
  $isCartOpen,
  removeCartItem,
  updateQuantity,
  toggleCart,
  closeCart,
  openCheckout,
  formatPrice,
} from '@/application/stores/cartStore';

export default function MiniCart() {
  const items = useStore($cartItems);
  const count = useStore($cartCount);
  const total = useStore($cartTotal);
  const isOpen = useStore($isCartOpen);

  return (
    <div className={`mini-cart ${count === 0 ? 'hidden' : ''}`}>
      {/* Expandable panel */}
      <div className={`mini-cart-panel ${isOpen ? 'open' : ''}`}>
        <div className="mcp-head">
          <span>Tu carrito</span>
          <button
            onClick={closeCart}
            style={{ color: 'var(--fg-3)', fontFamily: 'var(--mono-font)', fontSize: '14px', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            ×
          </button>
        </div>

        <div className="mcp-items">
          {items.length === 0 ? (
            <div className="mcp-empty">Tu carrito está vacío</div>
          ) : (
            items.map((item) => (
              <div className="mcp-item" key={item.productId}>
                <div className="mcp-item-thumb">
                  {item.sku.split('-')[0]}
                </div>
                <div>
                  <div className="mcp-item-name">{item.name}</div>
                  <div className="mcp-qty-ctrl">
                    <button onClick={() => updateQuantity(item.productId, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQuantity(item.productId, item.qty + 1)}>+</button>
                  </div>
                </div>
                <div>
                  <div className="mcp-item-price">{formatPrice(item.price * item.qty)}</div>
                  <button
                    className="mcp-remove"
                    onClick={() => removeCartItem(item.productId)}
                  >
                    remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="mcp-foot">
            <div className="mcp-sum">
              <span className="lbl">Total</span>
              <span className="amt">{formatPrice(total)}</span>
            </div>
            <button
              className="btn primary mcp-cta"
              onClick={openCheckout}
            >
              <span>Finalizar compra</span>
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>

      {/* Floating button */}
      <button className="mini-cart-btn" onClick={toggleCart}>
        <svg className="mini-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 4h12" />
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
        </svg>
        <span>Carrito</span>
        <span className="mini-cart-count">{count}</span>
        <span className="mini-cart-total">{formatPrice(total)}</span>
      </button>
    </div>
  );
}

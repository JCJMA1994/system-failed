import { useState } from 'react';
import type { Product } from '@/core/entities/Product';
import { addCartItem } from '@/application/stores/cartStore';

interface Props {
  products: Product[];
}

const VISUAL_MAP: Record<string, React.ReactNode> = {
  device: (
    <div className="product-visual">
      <div className="pv-device"></div>
    </div>
  ),
  browser: (
    <div className="product-visual">
      <div className="pv-browser"></div>
    </div>
  ),
  code: (
    <div className="product-visual">
      <div className="pv-code">
        <div></div><div></div><div></div><div></div><div></div><div></div>
      </div>
    </div>
  ),
  service: (
    <div className="product-visual">
      <div className="pv-service"></div>
    </div>
  ),
};

const CATEGORY_COUNTS = { all: 12, web: 5, mobile: 4, service: 3 };
const CATEGORY_LABELS: Record<string, string> = {
  web: 'Web',
  mobile: 'Mobile',
  service: 'Servicio',
};

export default function ProductCatalog({ products }: Props) {
  const [filter, setFilter] = useState('all');
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filtered = filter === 'all'
    ? products
    : products.filter((p) => p.category === filter);

  function handleAdd(product: Product) {
    addCartItem(product);
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1200);
  }

  return (
    <>
      <div className="shop-head">
        <p style={{ maxWidth: '48ch', color: 'var(--fg-2)', fontSize: '16px', lineHeight: '1.55' }}>
          Cada producto es un{' '}
          <em style={{ fontFamily: 'var(--serif-font)', color: 'var(--accent-2)' }}>sistema completo</em>
          : código, docs, tokens y un alma. Descarga inmediata, soporte por 12 meses, licencia comercial incluida.
        </p>
        <div className="filters">
          {(['all', 'web', 'mobile', 'service'] as const).map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'Todo' : cat === 'web' ? 'Web' : cat === 'mobile' ? 'Mobile' : 'Servicios'}
              <span className="count">{CATEGORY_COUNTS[cat]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="products">
        {filtered.map((p) => (
          <article key={p.id} className="product product--glass">
            <div className="product-media">
              <div className="product-media-inner">
                {VISUAL_MAP[p.visual]}
              </div>
            </div>
            <span className="product-cat">{CATEGORY_LABELS[p.category] ?? p.category}</span>
            <span className="product-sku">{p.sku}</span>
            <h3 dangerouslySetInnerHTML={{ __html: p.nameHtml }} />
            <p className="product-desc">{p.description}</p>
            <div className="product-foot">
              <div className="product-price">
                <span className="cur">$</span>
                <span className="amt">{p.price.toLocaleString('en-US')}</span>
                <span className="sub"> / {p.priceSuffix}</span>
              </div>
              <button
                className={`add-btn ${addedIds.has(p.id) ? 'added' : ''}`}
                onClick={() => handleAdd(p)}
                aria-label="Añadir al carrito"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

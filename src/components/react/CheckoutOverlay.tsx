import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  $cartItems,
  $cartTotal,
  $isCheckoutOpen,
  closeCheckout,
  clearCart,
  formatPrice,
} from '@/application/stores/cartStore';
import { checkoutSchema, type CheckoutFormData } from '@/core/entities/CheckoutForm';

export default function CheckoutOverlay() {
  const items = useStore($cartItems);
  const total = useStore($cartTotal);
  const isOpen = useStore($isCheckoutOpen);
  const [isDone, setIsDone] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [payMethod, setPayMethod] = useState<'card' | 'paypal' | 'crypto'>('card');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: 'card' },
  });

  function onSubmit(_data: CheckoutFormData) {
    const id = 'SF-' + Math.floor(Math.random() * 900000 + 100000);
    setOrderId(id);
    setIsDone(true);
  }

  function handleClose() {
    if (isDone) {
      clearCart();
      setIsDone(false);
    }
    closeCheckout();
  }

  if (!isOpen) return null;

  return (
    <div className={`checkout-page ${isOpen ? 'open' : ''}`}>
      <div className="checkout-head">
        <div className="brand">
          <span className="brand-mark"></span>
          <span>
            <b>SYSTEM</b><span className="slash">/</span><b>FAILED</b> · CHECKOUT
          </span>
        </div>
        <button className="close-btn" onClick={handleClose}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="checkout-body">
        {isDone ? (
          <div className="success-state" style={{ gridColumn: 'span 2' }}>
            <div className="success-ring">✓</div>
            <h2>Pedido <em>confirmado</em>.</h2>
            <p style={{ maxWidth: '40ch', margin: '0 auto 40px', color: 'var(--fg-2)', fontSize: '18px', lineHeight: '1.5' }}>
              Gracias. Los enlaces de descarga están en tu email. Si es un servicio, te contacto en menos de 12 horas para agendar la llamada.
            </p>
            <div style={{ fontFamily: 'var(--mono-font)', fontSize: '11px', color: 'var(--fg-3)', letterSpacing: '0.15em' }}>
              ORDEN · {orderId}
            </div>
            <button className="btn" style={{ marginTop: '40px' }} onClick={handleClose}>
              <span>Volver al inicio</span>
              <span className="arrow">→</span>
            </button>
          </div>
        ) : (
          <>
            <div className="checkout-form">
              <h2>Finaliza tu <em>orden</em>.</h2>

              <div className="steps-row">
                <div className="step-pill on"><span className="n">1</span><span>Contacto</span></div>
                <div className="step-pill on"><span className="n">2</span><span>Pago</span></div>
                <div className="step-pill"><span className="n">3</span><span>Confirmación</span></div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-grid">
                  <div className="field">
                    <label>Nombre</label>
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <span style={{ color: 'var(--danger)', fontSize: '11px', fontFamily: 'var(--mono-font)', marginTop: '4px', display: 'block' }}>
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      {...register('email')}
                    />
                    {errors.email && (
                      <span style={{ color: 'var(--danger)', fontSize: '11px', fontFamily: 'var(--mono-font)', marginTop: '4px', display: 'block' }}>
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                  <div className="field full">
                    <label>Empresa (opcional)</label>
                    <input type="text" placeholder="—" {...register('company')} />
                  </div>
                  <div className="field full">
                    <label>País</label>
                    <select {...register('country')}>
                      <option value="">Selecciona</option>
                      <option>México</option>
                      <option>Argentina</option>
                      <option>Colombia</option>
                      <option>España</option>
                      <option>Chile</option>
                      <option>Perú</option>
                      <option>Estados Unidos</option>
                      <option>Otro</option>
                    </select>
                    {errors.country && (
                      <span style={{ color: 'var(--danger)', fontSize: '11px', fontFamily: 'var(--mono-font)', marginTop: '4px', display: 'block' }}>
                        {errors.country.message}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label>Tarjeta</label>
                    <input
                      type="text"
                      placeholder="•••• •••• •••• 4242"
                      maxLength={19}
                      {...register('cardNumber')}
                    />
                    {errors.cardNumber && (
                      <span style={{ color: 'var(--danger)', fontSize: '11px', fontFamily: 'var(--mono-font)', marginTop: '4px', display: 'block' }}>
                        {errors.cardNumber.message}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label>CVV · Vence</label>
                    <input
                      type="text"
                      placeholder="123 · 12/28"
                      {...register('cardExpiry')}
                    />
                    {errors.cardExpiry && (
                      <span style={{ color: 'var(--danger)', fontSize: '11px', fontFamily: 'var(--mono-font)', marginTop: '4px', display: 'block' }}>
                        {errors.cardExpiry.message}
                      </span>
                    )}
                  </div>
                  <div className="field full">
                    <label>Método de pago</label>
                    <div className="pay-methods">
                      {(['card', 'paypal', 'crypto'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`pay-method ${payMethod === m ? 'on' : ''}`}
                          onClick={() => setPayMethod(m)}
                        >
                          {m === 'card' ? 'Tarjeta' : m === 'paypal' ? 'PayPal' : 'Crypto'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    className="btn primary full"
                    type="submit"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}
                  >
                    <span>Pagar {formatPrice(total)}</span>
                    <span className="arrow">→</span>
                  </button>
                </div>
              </form>
            </div>

            <aside className="checkout-summary">
              <div className="eyebrow" style={{ marginBottom: '20px' }}>
                Resumen · {items.length} ítem{items.length !== 1 ? 's' : ''}
              </div>
              {items.map((item) => (
                <div className="cs-item" key={item.productId}>
                  <div>
                    <div className="cs-name">{item.name}</div>
                    <div className="cs-qty">{item.sku} · ×{item.qty}</div>
                  </div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: '17px' }}>
                    {formatPrice(item.price * item.qty)}
                  </div>
                </div>
              ))}
              <div className="cs-item" style={{ borderBottom: 'none' }}>
                <div>
                  <div className="cs-name" style={{ fontSize: '13px', color: 'var(--fg-3)', fontFamily: 'var(--mono-font)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Subtotal
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--display)', fontSize: '17px' }}>
                  {formatPrice(total)}
                </div>
              </div>
              <div className="cs-item" style={{ borderBottom: 'none' }}>
                <div>
                  <div className="cs-name" style={{ fontSize: '13px', color: 'var(--fg-3)', fontFamily: 'var(--mono-font)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Impuestos
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--display)', fontSize: '17px' }}>$0</div>
              </div>
              <div className="cs-total">
                <span>Total</span>
                <span>
                  <em style={{ fontFamily: 'var(--serif-font)', color: 'var(--accent-2)', fontStyle: 'italic' }}>
                    {formatPrice(total)}
                  </em>
                </span>
              </div>
              <p style={{ marginTop: '24px', fontSize: '11px', color: 'var(--fg-4)', lineHeight: '1.5', fontFamily: 'var(--mono-font)', letterSpacing: '0.05em' }}>
                ✓ 14 días de reembolso · ✓ Descarga inmediata · ✓ Licencia comercial · ✓ 12 meses de updates
              </p>
            </aside>
          </>
        )}
      </div>
    </div>
  );
}

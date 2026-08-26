import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api/orderApi';

const Checkout = () => {
  const { cart, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    email: user?.username || '',
    firstName: 'Jane',
    lastName: 'Operative',
    address: '123 Sector Grid',
    city: 'Neo Tokyo',
    postalCode: '90001',
  });

  const [payment, setPayment] = useState({
    cardNumber: '4242 •••• •••• 4242',
    expiry: '12/28',
    cvc: '888',
  });

  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState(null);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!cart.items || cart.items.length === 0) {
      setError('Cannot checkout with an empty arsenal.');
      return;
    }

    try {
      setPlacingOrder(true);
      setError(null);

      // Generate secure idempotency key
      const idempotencyKey = crypto.randomUUID
        ? crypto.randomUUID()
        : 'idemp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);

      const order = await orderApi.checkout(idempotencyKey);
      await refreshCart();
      navigate('/orders', { state: { newOrderId: order.orderId } });
    } catch (err) {
      console.error('Checkout failed', err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.idempotencyKey ||
        'Deployment failed: Stock unavailable or cart state out of sync.';
      setError(msg);
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      <div className="mb-8">
        <h1 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold tracking-tight mb-2">
          Mission Checkout
        </h1>
        <p className="font-body-md text-xs sm:text-sm text-text-muted">
          Authorize equipment acquisition and secure deployment vectors.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error/10 border border-error rounded-sm flex items-center gap-3 text-error text-xs font-mono">
          <span className="material-symbols-outlined">error</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Shipping & Payment */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Shipping Section */}
          <section className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 shadow-xl">
            <h2 className="font-headline-md text-lg text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim">local_shipping</span>
              Vector / Shipping Coordinates
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="md:col-span-2">
                <label className="block text-on-surface-variant font-label-caps mb-1.5">
                  COMMUNICATION IDENTIFIER (EMAIL)
                </label>
                <input
                  type="email"
                  required
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">FIRST NAME</label>
                <input
                  type="text"
                  required
                  value={shipping.firstName}
                  onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">LAST NAME</label>
                <input
                  type="text"
                  required
                  value={shipping.lastName}
                  onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-on-surface-variant font-label-caps mb-1.5">STREET ADDRESS</label>
                <input
                  type="text"
                  required
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">SECTOR / CITY</label>
                <input
                  type="text"
                  required
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">POSTAL GRID</label>
                <input
                  type="text"
                  required
                  value={shipping.postalCode}
                  onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 shadow-xl">
            <h2 className="font-headline-md text-lg text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim">credit_card</span>
              Payment Protocol
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="md:col-span-2">
                <label className="block text-on-surface-variant font-label-caps mb-1.5">CARD NUMBER</label>
                <input
                  type="text"
                  required
                  value={payment.cardNumber}
                  onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">EXPIRATION (MM/YY)</label>
                <input
                  type="text"
                  required
                  value={payment.expiry}
                  onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-on-surface-variant font-label-caps mb-1.5">CVC / PROTOCOL</label>
                <input
                  type="password"
                  required
                  value={payment.cvc}
                  onChange={(e) => setPayment({ ...payment, cvc: e.target.value })}
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm px-4 py-2.5 text-primary focus:border-primary-fixed-dim outline-none transition-colors"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-28 bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 shadow-2xl flex flex-col gap-6">
            <h2 className="font-headline-md text-xl text-primary border-b border-border-subtle pb-4">
              Mission Manifest
            </h2>

            {/* Item list */}
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
              {cart.items?.map((item) => (
                <div key={item.itemId} className="flex justify-between items-center text-xs font-mono">
                  <div className="flex-1 pr-2">
                    <p className="text-primary truncate">{item.productName}</p>
                    <p className="text-text-muted">Qty {item.quantity} &times; ${Number(item.unitPrice).toFixed(2)}</p>
                  </div>
                  <span className="text-primary-fixed-dim font-bold">
                    ${Number(item.subtotal).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-border-subtle pt-4 flex flex-col gap-2.5 text-xs font-mono">
              <div className="flex justify-between text-on-surface">
                <span>Subtotal</span>
                <span>${Number(cart.totalAmount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-surface">
                <span>Shipping</span>
                <span className="text-primary-fixed-dim">Free / Priority</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Estimated Tax</span>
                <span>$0.00</span>
              </div>

              <div className="border-t border-border-subtle pt-3 flex justify-between items-center text-base font-bold">
                <span className="text-primary">Total</span>
                <span className="text-primary-fixed-dim text-xl">
                  ${Number(cart.totalAmount).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              disabled={placingOrder || !cart.items || cart.items.length === 0}
              className="w-full btn-primary py-4 rounded-sm flex items-center justify-center gap-2 text-xs shadow-[0_0_25px_rgba(144,255,0,0.25)] disabled:opacity-50"
            >
              {placingOrder ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin"></div>
                  <span>AUTHORIZING TRANSACTION...</span>
                </>
              ) : (
                <>
                  <span>CONFIRM &amp; PLACE ORDER</span>
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                </>
              )}
            </button>

            <p className="font-mono text-[10px] text-text-muted text-center flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              Idempotent Atomic Transaction Protected
            </p>
          </div>
        </div>
      </form>
    </main>
  );
};

export default Checkout;

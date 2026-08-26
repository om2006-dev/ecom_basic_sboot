import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeItem, addToCart, clearCart, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [updatingId, setUpdatingId] = useState(null);

  if (!isAuthenticated) {
    navigate('/auth');
    return null;
  }

  const handleUpdateQuantity = async (productId, delta) => {
    try {
      setUpdatingId(productId);
      await addToCart(productId, delta);
    } catch (err) {
      console.error('Failed to update quantity', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      setUpdatingId(itemId);
      await removeItem(itemId);
    } catch (err) {
      console.error('Failed to remove item', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const hasItems = cart.items && cart.items.length > 0;

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      <div className="mb-8 flex justify-between items-end border-b border-border-subtle pb-4">
        <div>
          <h1 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold tracking-tight mb-1">
            Your Arsenal
          </h1>
          <p className="text-text-muted font-body-md text-sm">
            Review your tactical loadout before deployment.
          </p>
        </div>

        {hasItems && (
          <button
            onClick={clearCart}
            className="text-xs font-mono text-error hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
            Flush Arsenal
          </button>
        )}
      </div>

      {!hasItems ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="material-symbols-outlined text-6xl text-border-subtle mb-4">
            remove_shopping_cart
          </span>
          <h2 className="font-headline-md text-xl text-primary mb-2">Arsenal is Depleted</h2>
          <p className="font-body-md text-xs text-text-muted max-w-sm mb-6">
            Your combat loadout currently contains no active equipment.
          </p>
          <Link to="/products" className="btn-primary text-xs px-8 py-3.5 rounded-sm">
            Explore Hardware Arsenal
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items List */}
          <div className="w-full lg:w-2/3 flex flex-col gap-4">
            {cart.items.map((item) => (
              <div
                key={item.itemId}
                className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-4 md:p-6 flex gap-6 relative group transition-all card-hover"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-surface-charcoal border border-border-subtle rounded flex items-center justify-center overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCqz0FPTUoK5bLePMWuDJ6Qaj2_JH5G5ltGDOhLZBYuAmWD_7UcZOj5XKCq1MEWTlJNu6erxHlE78RQLMpQSsY6lhZI_5pfP0UDPwtjrr4mf9BQMPwE0IQdegqtNcAtENRpe_1jNN1YYQ0GFFRRwgH70Jw20RBLpKpJEP6xAi-oVAsagDs5dCDNJ5k3xPRkvoixY8kXZQTWDw9b6X1WWvQyWCi7RrEBXVhG7Fumq3YDATNayGFcKI9"
                    alt={item.productName}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <div className="flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <Link to={`/product/${item.productId}`}>
                        <h3 className="font-headline-md text-lg text-primary hover:text-primary-fixed-dim transition-colors">
                          {item.productName}
                        </h3>
                      </Link>
                      <button
                        onClick={() => handleRemove(item.itemId)}
                        disabled={updatingId === item.itemId}
                        className="text-text-muted hover:text-error transition-colors p-1"
                        title="Remove item"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>

                    <p className="font-mono text-primary-fixed-dim text-sm font-semibold">
                      ${Number(item.unitPrice).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-border-subtle/40">
                    {/* Quantity controls */}
                    <div className="flex items-center bg-surface-charcoal border border-border-subtle rounded">
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, -1)}
                        disabled={item.quantity <= 1 || updatingId === item.productId}
                        className="px-3 py-1 text-text-muted hover:text-primary disabled:opacity-30 transition-colors font-mono"
                      >
                        -
                      </button>
                      <span className="font-mono text-xs w-8 text-center text-primary">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.productId, 1)}
                        disabled={updatingId === item.productId}
                        className="px-3 py-1 text-text-muted hover:text-primary transition-colors font-mono"
                      >
                        +
                      </button>
                    </div>

                    <div className="font-mono text-xs text-text-muted">
                      Subtotal: <span className="text-primary font-bold">${Number(item.subtotal).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 sticky top-28 shadow-2xl">
              <h2 className="font-headline-md text-xl text-primary mb-6 border-b border-border-subtle pb-3">
                Loadout Summary
              </h2>

              <div className="space-y-3 font-mono text-xs mb-6">
                <div className="flex justify-between text-on-surface">
                  <span>Subtotal</span>
                  <span>${Number(cart.totalAmount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface">
                  <span>Tactical Shipping</span>
                  <span className="text-primary-fixed-dim font-bold">Complimentary</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Estimated Tax</span>
                  <span>$0.00</span>
                </div>

                <div className="h-px bg-border-subtle my-3"></div>

                <div className="flex justify-between text-primary font-bold text-base">
                  <span>Total Amount</span>
                  <span className="text-primary-fixed-dim text-xl font-bold">
                    ${Number(cart.totalAmount).toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full btn-primary font-label-caps text-xs py-4 rounded-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(144,255,0,0.25)]"
              >
                <span>Proceed to Checkout</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 text-text-muted font-mono text-[11px]">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                256-Bit Encrypted Channel
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Cart;

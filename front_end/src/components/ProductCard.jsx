import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, featured = false }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const imageUrl = product.image
    ? `data:${product.imageType || 'image/png'};base64,${product.image}`
    : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCqz0FPTUoK5bLePMWuDJ6Qaj2_JH5G5ltGDOhLZBYuAmWD_7UcZOj5XKCq1MEWTlJNu6erxHlE78RQLMpQSsY6lhZI_5pfP0UDPwtjrr4mf9BQMPwE0IQdegqtNcAtENRpe_1jNN1YYQ0GFFRRwgH70Jw20RBLpKpJEP6xAi-oVAsagDs5dCDNJ5k3xPRkvoixY8kXZQTWDw9b6X1WWvQyWCi7RrEBXVhG7Fumq3YDATNayGFcKI9';

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    try {
      setAdding(true);
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (err) {
      console.error('Failed to add to cart', err);
    } finally {
      setAdding(false);
    }
  };

  const isAvailable = product.available && product.quantity > 0;
  const isLowStock = isAvailable && product.quantity <= 5;

  if (featured) {
    return (
      <article className="col-span-1 md:col-span-8 bg-surface-panel border border-border-subtle rounded-DEFAULT overflow-hidden group emerald-glow transition-all flex flex-col md:flex-row h-full">
        <div className="w-full md:w-3/5 h-64 md:h-auto bg-surface-charcoal relative p-8 flex items-center justify-center overflow-hidden">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover absolute inset-0 opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
          />
          <span className="absolute top-4 left-4 bg-primary-fixed-dim text-background font-label-caps text-xs px-2.5 py-1 rounded-sm uppercase tracking-wider font-bold z-10">
            Featured Spec
          </span>
        </div>

        <div className="w-full md:w-2/5 p-8 flex flex-col justify-between z-10 bg-surface-panel">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  isAvailable ? 'bg-primary-fixed-dim animate-pulse' : 'bg-error'
                }`}
              ></span>
              <span
                className={`font-label-caps text-xs ${
                  isAvailable ? 'text-primary-fixed-dim' : 'text-error'
                }`}
              >
                {isAvailable ? (isLowStock ? `Only ${product.quantity} Left` : 'In Stock') : 'Unavailable'}
              </span>
            </div>

            <Link to={`/product/${product.id}`}>
              <h2 className="font-headline-md text-2xl text-primary mb-2 hover:text-primary-fixed-dim transition-colors line-clamp-1">
                {product.name}
              </h2>
            </Link>
            <p className="font-body-md text-xs text-text-muted mb-6 line-clamp-3">
              {product.description}
            </p>
          </div>

          <div>
            <div className="font-mono text-primary-fixed-dim text-xl font-bold mb-4">
              ${Number(product.price).toFixed(2)}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!isAvailable || adding}
              className={`w-full py-3 rounded-sm font-label-caps text-xs uppercase tracking-widest font-bold transition-all ${
                added
                  ? 'bg-secondary text-[#0a0a0a]'
                  : isAvailable
                  ? 'bg-primary-fixed-dim text-background hover:scale-[1.02] shadow-[0_0_15px_rgba(144,255,0,0.2)]'
                  : 'bg-surface-variant text-text-muted cursor-not-allowed'
              }`}
            >
              {adding ? 'Initializing...' : added ? 'Equipped to Cart!' : isAvailable ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="col-span-1 md:col-span-4 bg-surface-panel border border-border-subtle rounded-DEFAULT overflow-hidden group emerald-glow transition-all flex flex-col h-full card-hover">
      <Link
        to={`/product/${product.id}`}
        className="h-60 bg-surface-charcoal relative flex items-center justify-center p-6 overflow-hidden block"
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="object-cover w-full h-full absolute inset-0 opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
      </Link>

      <div className="p-6 flex flex-col flex-grow justify-between bg-surface-panel z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isAvailable ? 'bg-primary-fixed-dim' : 'bg-error'
              }`}
            ></span>
            <span
              className={`font-label-caps text-xs ${
                isAvailable ? 'text-primary-fixed-dim' : 'text-error'
              }`}
            >
              {isAvailable ? (isLowStock ? `Low Stock (${product.quantity})` : 'In Stock') : 'Out of Stock'}
            </span>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-headline-md text-primary text-lg mb-1 hover:text-primary-fixed-dim transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-body-md text-xs text-text-muted line-clamp-2 mb-2">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-border-subtle/50">
          <div className="font-mono text-primary-fixed-dim text-lg font-semibold mb-3">
            ${Number(product.price).toFixed(2)}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!isAvailable || adding}
            className={`w-full py-2.5 rounded-sm font-label-caps text-xs uppercase tracking-widest transition-all ${
              added
                ? 'bg-secondary text-[#0a0a0a] font-bold'
                : isAvailable
                ? 'border border-primary-fixed-dim text-primary-fixed-dim bg-transparent hover:bg-primary-fixed-dim/10 hover:shadow-[0_0_15px_rgba(144,255,0,0.15)]'
                : 'border border-border-subtle text-text-muted bg-transparent cursor-not-allowed'
            }`}
          >
            {adding ? 'Equipping...' : added ? 'Equipped!' : isAvailable ? 'Add to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

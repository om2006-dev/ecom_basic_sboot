import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productApi.getById(id);
        if (!data) {
          setError('Component specification not found.');
        } else {
          setProduct(data);
        }
      } catch (err) {
        console.error('Failed to load product details', err);
        setError('Failed to retrieve component specifications.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    try {
      setAdding(true);
      await addToCart(product.id, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error('Failed to add item to cart', err);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
          Querying Specification Matrix...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen pt-32 px-4 text-center">
        <span className="material-symbols-outlined text-5xl text-error mb-2">error</span>
        <h2 className="font-headline-md text-2xl text-primary mb-2">Item Not Found</h2>
        <p className="text-text-muted text-sm mb-6">{error || 'The requested hardware profile does not exist.'}</p>
        <Link to="/products" className="btn-primary text-xs px-6 py-3 rounded-sm">
          Return to Arsenal
        </Link>
      </div>
    );
  }

  const imageUrl = product.image
    ? `data:${product.imageType || 'image/png'};base64,${product.image}`
    : 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvQd9ERQmbU_VsgfoRKUWNJ7n8tvbWqGV_CNdSmng4VJS6PP_jnnlwUfN5N2GMgAItcKemnUVNXU8CP2DQvqBdWkajM-ZWS9jIO-q3LgZLc1MO_xZHW0ci5KQwkfbqkcqQX0q7aFo3v-kE850I-7n0QFvjlpf9Bx4bBNJEivAO0hE63R8eUuUA8sLNb1oQix0rSfcK0QVtjWeHgHrAGmEiG7t946LmFNA8kFbnE8ie3MAYXTI0szvu';

  const isAvailable = product.available && product.quantity > 0;

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      {/* Back to store navigation */}
      <div className="mb-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-text-muted hover:text-primary-fixed-dim transition-colors font-label-caps text-xs tracking-wider"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          BACK TO ARSENAL
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Product Imagery */}
        <div className="md:col-span-7 flex flex-col gap-4">
          <div className="w-full aspect-[4/3] bg-surface-panel border border-border-subtle rounded-DEFAULT flex items-center justify-center overflow-hidden group">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Product Details Panel */}
        <div className="md:col-span-5 flex flex-col justify-start">
          {/* Status Badge */}
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex items-center bg-surface-panel border border-border-subtle px-3 py-1 rounded font-label-caps text-xs tracking-widest">
              <span
                className={`w-2 h-2 rounded-full mr-2 ${
                  isAvailable ? 'bg-primary-fixed-dim animate-pulse' : 'bg-error'
                }`}
              ></span>
              <span className={isAvailable ? 'text-primary' : 'text-error'}>
                {isAvailable ? 'IN STOCK' : 'UNAVAILABLE'}
              </span>
            </span>
            {isAvailable && (
              <span className="text-text-muted font-mono text-xs">
                {product.quantity <= 10 ? `Only ${product.quantity} left in depot` : `${product.quantity} units available`}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display-lg text-2xl sm:text-4xl text-primary mb-3 text-glow uppercase tracking-tight">
            {product.name}
          </h1>

          {/* Price */}
          <div className="font-mono text-primary-fixed-dim text-3xl font-bold mb-6">
            ${Number(product.price).toFixed(2)}
          </div>

          {/* Description */}
          <p className="font-body-md text-sm text-on-surface-variant mb-8 border-b border-border-subtle pb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Configuration / Add to Cart Action */}
          <div className="flex flex-col gap-6 mb-8">
            <div className="flex flex-col gap-2">
              <label className="font-label-caps text-xs text-text-muted uppercase tracking-wider">
                ALLOCATION QUANTITY
              </label>
              <div className="flex items-center w-36 h-12 bg-surface-charcoal border border-border-subtle rounded-sm">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-full flex items-center justify-center text-primary hover:text-primary-fixed-dim transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">remove</span>
                </button>
                <input
                  type="text"
                  readOnly
                  value={quantity}
                  className="flex-grow text-center bg-transparent border-none text-primary font-mono text-sm focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.quantity, q + 1))}
                  className="w-10 h-full flex items-center justify-center text-primary hover:text-primary-fixed-dim transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!isAvailable || adding}
              className={`w-full h-14 flex items-center justify-center gap-2 font-label-caps text-xs uppercase tracking-[0.15em] rounded-sm transition-all ${
                added
                  ? 'bg-secondary text-[#0a0a0a] font-bold'
                  : isAvailable
                  ? 'btn-primary shadow-[0_0_20px_rgba(144,255,0,0.25)]'
                  : 'bg-surface-variant text-text-muted cursor-not-allowed'
              }`}
            >
              <span>{adding ? 'SYNCHRONIZING...' : added ? 'EQUIPPED TO ARSENAL!' : isAvailable ? 'ADD TO ARSENAL' : 'OUT OF STOCK'}</span>
              <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
            </button>
          </div>

          {/* Technical Specs Accordion */}
          <div className="flex flex-col border-t border-border-subtle pt-4">
            <button
              onClick={() => setSpecsOpen(!specsOpen)}
              className="py-3 flex justify-between items-center text-left group"
            >
              <span className="font-label-caps text-xs text-primary group-hover:text-primary-fixed-dim transition-colors tracking-wider">
                TECHNICAL SPECIFICATIONS
              </span>
              <span className="material-symbols-outlined text-primary group-hover:text-primary-fixed-dim transition-transform duration-300">
                {specsOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {specsOpen && (
              <div className="py-3 text-on-surface-variant font-mono text-xs grid grid-cols-2 gap-y-3 bg-surface-charcoal/50 p-4 rounded border border-border-subtle/50 animate-fadeIn">
                <span className="text-text-muted">ID Code</span>
                <span className="text-primary-fixed-dim">#ENX-{product.id}</span>
                <span className="text-text-muted">Stock Level</span>
                <span>{product.quantity} Units</span>
                <span className="text-text-muted">Deployment Date</span>
                <span>{product.date || 'Standard Issue'}</span>
                <span className="text-text-muted">Status</span>
                <span className="text-secondary">{product.available ? 'Active Line' : 'Decommissioned'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;

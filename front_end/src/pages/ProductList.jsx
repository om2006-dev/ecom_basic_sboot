import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/auth');
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productApi.getAll();
        setProducts(data || []);
      } catch (err) {
        console.error('Failed to load products', err);
        setError('Failed to establish link with hardware database.');
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Dynamic filter logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 w-full max-w-[1440px] mx-auto min-h-screen">
      {/* Header & Controls */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 border-b border-border-subtle pb-6">
        <div>
          <h1 className="font-headline-lg text-3xl md:text-5xl text-primary font-bold tracking-tight mb-2">
            Hardware Arsenal
          </h1>
          <p className="font-body-md text-sm text-text-muted">
            Precision engineered peripherals and components for peak tactical supremacy.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-4 w-full md:w-auto items-center">
          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search arsenal..."
              className="w-full bg-surface-charcoal border border-border-subtle rounded-sm py-2.5 pl-10 pr-4 text-xs text-primary focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-fixed-dim transition-colors outline-none font-mono placeholder:text-text-muted"
            />
          </div>

          {/* Category Chips */}
          <div className="flex gap-2">
            {['ALL', 'KEYBOARDS', 'AUDIO', 'MICE'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-sm font-mono text-xs transition-colors border ${
                  selectedCategory === cat
                    ? 'bg-surface-variant border-primary-fixed-dim text-primary-fixed-dim'
                    : 'bg-surface-charcoal border-border-subtle text-text-muted hover:border-primary-fixed-dim/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Loading & Error States */}
      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center gap-4">
          <div className="w-10 h-10 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
          <p className="font-mono text-xs text-text-muted tracking-widest uppercase">
            Synchronizing Hardware Registry...
          </p>
        </div>
      ) : error ? (
        <div className="py-16 text-center">
          <span className="material-symbols-outlined text-4xl text-error mb-2">error</span>
          <p className="font-headline-md text-error text-lg mb-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary text-xs px-4 py-2 mt-2"
          >
            Retry Sync
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-24 flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-6xl text-border-subtle mb-4">
            inventory_2
          </span>
          <h3 className="font-headline-md text-xl text-primary mb-2">No Matching Hardware Found</h3>
          <p className="font-body-md text-xs text-text-muted max-w-sm mb-6">
            No components matched your search query. Adjust keywords or explore other categories.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="btn-secondary text-xs px-6 py-2 rounded-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* Product Grid (Bento style) */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Featured First Item */}
          {filteredProducts.length > 0 && (
            <ProductCard product={filteredProducts[0]} featured={true} />
          )}

          {/* Remaining Items */}
          {filteredProducts.slice(1).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default ProductList;

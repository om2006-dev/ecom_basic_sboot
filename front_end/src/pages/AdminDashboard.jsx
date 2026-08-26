import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productApi } from '../api/productApi';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productApi.getAll();
      setProducts(data || []);
    } catch (err) {
      console.error('Failed to load admin products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to decommission [${name}] (ID: ${id}) from the database?`)) {
      return;
    }

    try {
      setDeletingId(id);
      await productApi.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Failed to delete product', err);
      alert(err.response?.data?.message || 'Failed to delete product. Ensure admin privileges.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id?.toString().includes(searchQuery)
  );

  const totalStock = products.reduce((acc, p) => acc + (p.quantity || 0), 0);
  const lowStockCount = products.filter((p) => p.quantity <= 5).length;

  return (
    <main className="flex-grow pt-24 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8 border-b border-border-subtle pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-fixed-dim animate-pulse"></span>
            <span className="font-mono text-xs text-primary-fixed-dim uppercase tracking-widest">
              ADMIN COMMAND LEVEL ACCESS
            </span>
          </div>
          <h1 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold tracking-tight">
            Command Center
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-text-muted">
            Hardware registry overview, inventory allocations, and deployment operations.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/admin/products/new"
            className="btn-primary text-xs px-5 py-3 rounded-sm flex items-center gap-2 shadow-[0_0_20px_rgba(144,255,0,0.25)]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>INITIALIZE COMPONENT</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 glow-hover transition-all">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 bg-surface-variant rounded text-primary-fixed-dim">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            <span className="font-mono text-[11px] text-primary-fixed-dim bg-primary-fixed-dim/10 px-2 py-0.5 rounded">
              TOTAL REGISTRY
            </span>
          </div>
          <p className="font-label-caps text-xs text-text-muted mb-1">REGISTERED HARDWARE</p>
          <h3 className="font-mono text-3xl text-primary font-bold">{products.length} Models</h3>
        </div>

        <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 glow-hover transition-all">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 bg-surface-variant rounded text-secondary">
              <span className="material-symbols-outlined">warehouse</span>
            </div>
            <span className="font-mono text-[11px] text-primary-fixed-dim bg-primary-fixed-dim/10 px-2 py-0.5 rounded">
              ALLOCATION
            </span>
          </div>
          <p className="font-label-caps text-xs text-text-muted mb-1">TOTAL STOCK IN DEPOT</p>
          <h3 className="font-mono text-3xl text-primary font-bold">{totalStock} Units</h3>
        </div>

        <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT p-6 glow-hover transition-all">
          <div className="flex justify-between items-start mb-3">
            <div className="p-2.5 bg-surface-variant rounded text-error">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <span className="font-mono text-[11px] text-error bg-error/10 px-2 py-0.5 rounded">
              ALERT
            </span>
          </div>
          <p className="font-label-caps text-xs text-text-muted mb-1">LOW STOCK ALERTS</p>
          <h3 className="font-mono text-3xl text-error font-bold">{lowStockCount} Items</h3>
        </div>
      </div>

      {/* Main Content Area: Product Table */}
      <div className="bg-surface-panel border border-border-subtle rounded-DEFAULT overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="font-headline-md text-xl text-primary">Inventory Matrix</h3>
          <div className="relative w-full sm:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, name, desc..."
              className="w-full bg-[#121212] border border-border-subtle rounded-sm pl-10 pr-4 py-2 text-xs font-mono text-primary focus:border-primary-fixed-dim outline-none transition-colors"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
            <p className="font-mono text-xs text-text-muted uppercase">Querying Registry...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-text-muted font-mono text-xs">
            No hardware components matching query found in depot.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-surface-container-low font-label-caps text-xs text-text-muted">
                  <th className="py-4 px-6 w-16">ID</th>
                  <th className="py-4 px-6">COMPONENT</th>
                  <th className="py-4 px-6">PRICE</th>
                  <th className="py-4 px-6">STOCK LEVEL</th>
                  <th className="py-4 px-6">STATUS</th>
                  <th className="py-4 px-6 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs text-on-surface divide-y divide-border-subtle/50">
                {filteredProducts.map((p) => {
                  const imageUrl = p.image
                    ? `data:${p.imageType || 'image/png'};base64,${p.image}`
                    : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCqz0FPTUoK5bLePMWuDJ6Qaj2_JH5G5ltGDOhLZBYuAmWD_7UcZOj5XKCq1MEWTlJNu6erxHlE78RQLMpQSsY6lhZI_5pfP0UDPwtjrr4mf9BQMPwE0IQdegqtNcAtENRpe_1jNN1YYQ0GFFRRwgH70Jw20RBLpKpJEP6xAi-oVAsagDs5dCDNJ5k3xPRkvoixY8kXZQTWDw9b6X1WWvQyWCi7RrEBXVhG7Fumq3YDATNayGFcKI9';

                  return (
                    <tr key={p.id} className="hover:bg-surface-variant/30 transition-colors">
                      <td className="py-4 px-6 text-text-muted">#{p.id}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={imageUrl}
                            alt={p.name}
                            className="w-10 h-10 object-cover rounded bg-surface-charcoal border border-border-subtle flex-shrink-0"
                          />
                          <div>
                            <p className="font-bold text-primary text-sm">{p.name}</p>
                            <p className="text-[11px] text-text-muted max-w-xs truncate">
                              {p.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-bold text-primary-fixed-dim text-sm">
                        ${Number(p.price).toFixed(2)}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`font-bold ${
                            p.quantity <= 5 ? 'text-error' : 'text-primary'
                          }`}
                        >
                          {p.quantity} Units
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-label-caps uppercase ${
                            p.available
                              ? 'bg-primary-fixed-dim/10 text-primary-fixed-dim border border-primary-fixed-dim/30'
                              : 'bg-error/10 text-error border border-error/30'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              p.available ? 'bg-primary-fixed-dim' : 'bg-error'
                            }`}
                          ></span>
                          {p.available ? 'Active' : 'Offline'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/admin/products/edit/${p.id}`}
                            className="p-1.5 rounded bg-surface-charcoal border border-border-subtle hover:border-primary-fixed-dim text-text-muted hover:text-primary transition-colors"
                            title="Edit Component"
                          >
                            <span className="material-symbols-outlined text-[16px]">edit</span>
                          </Link>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            disabled={deletingId === p.id}
                            className="p-1.5 rounded bg-surface-charcoal border border-border-subtle hover:border-error text-text-muted hover:text-error transition-colors disabled:opacity-50"
                            title="Decommission Component"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
};

export default AdminDashboard;

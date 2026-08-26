import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { orderApi } from '../api/orderApi';
import { useAuth } from '../context/AuthContext';

const OrderHistory = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [successBanner, setSuccessBanner] = useState(
    location.state?.newOrderId ? `Acquisition Order #${location.state.newOrderId} successfully deployed!` : null
  );

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderApi.getOrderHistory();
      setOrders(data || []);
    } catch (err) {
      console.error('Failed to load order history', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm(`Confirm cancellation of Order #${orderId}? Stock will be restored to depot.`)) {
      return;
    }

    try {
      setCancellingId(orderId);
      const updatedOrder = await orderApi.cancelOrder(orderId);
      setOrders((prev) =>
        prev.map((ord) => (ord.orderId === orderId ? updatedOrder : ord))
      );
    } catch (err) {
      console.error('Failed to cancel order', err);
      alert(err.response?.data?.message || 'Failed to cancel order.');
    } finally {
      setCancellingId(null);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId?.toString().includes(searchQuery) ||
      order.idempotencyKey?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items?.some((item) => item.productName?.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <main className="flex-grow pt-28 pb-16 px-4 md:px-16 max-w-[1440px] mx-auto w-full min-h-screen">
      {successBanner && (
        <div className="mb-6 p-4 bg-primary-fixed-dim/15 border border-primary-fixed-dim text-primary-fixed-dim rounded flex justify-between items-center text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">check_circle</span>
            <span>{successBanner}</span>
          </div>
          <button onClick={() => setSuccessBanner(null)} className="hover:text-white">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-8">
        {/* Account Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-surface-charcoal border border-border-subtle rounded-DEFAULT p-6 sticky top-28 shadow-xl">
            <h2 className="font-label-caps text-xs text-text-muted mb-4 uppercase tracking-wider">
              OPERATIVE PROFILE
            </h2>
            <div className="mb-4 pb-4 border-b border-border-subtle/50">
              <p className="font-mono text-xs text-primary truncate font-bold">{user?.username}</p>
              <span className="inline-block mt-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface-panel text-primary-fixed-dim">
                {user?.role}
              </span>
            </div>

            <nav className="flex flex-col gap-1.5 font-mono text-xs">
              <div className="flex items-center gap-3 px-3 py-2.5 rounded bg-surface-variant text-primary-fixed-dim border-l-2 border-primary-fixed-dim font-medium">
                <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                <span>Order History</span>
              </div>
              <Link
                to="/products"
                className="flex items-center gap-3 px-3 py-2.5 rounded text-on-surface hover:bg-surface-variant hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                <span>Hardware Arsenal</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Order History Canvas */}
        <div className="flex-grow">
          <div className="mb-8">
            <h1 className="font-headline-lg text-3xl md:text-4xl text-primary font-bold tracking-tight mb-1">
              Order History
            </h1>
            <p className="font-body-md text-xs sm:text-sm text-text-muted">
              Track, audit, and manage your hardware acquisitions.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="col-span-1 md:col-span-2 bg-surface-charcoal border border-border-subtle rounded p-1 flex items-center">
              <span className="material-symbols-outlined text-text-muted px-3 text-sm">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order ID, Key, or Component Name..."
                className="w-full bg-transparent border-none text-primary font-mono text-xs focus:ring-0 placeholder:text-text-muted outline-none"
              />
            </div>

            <div className="col-span-1 bg-surface-charcoal border border-border-subtle rounded p-1 flex">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full bg-transparent border-none text-primary font-mono text-xs focus:ring-0 px-3 py-1.5 outline-none cursor-pointer"
              >
                <option value="ALL" className="bg-surface-panel">All Statuses</option>
                <option value="CONFIRMED" className="bg-surface-panel">Confirmed</option>
                <option value="PENDING" className="bg-surface-panel">Pending</option>
                <option value="CANCELLED" className="bg-surface-panel">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Orders List */}
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
              <p className="font-mono text-xs text-text-muted tracking-widest uppercase">
                Loading Acquisition Records...
              </p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-surface-panel border border-border-subtle rounded-DEFAULT p-8">
              <span className="material-symbols-outlined text-5xl text-border-subtle mb-3">
                receipt_long
              </span>
              <h3 className="font-headline-md text-lg text-primary mb-1">No Orders Found</h3>
              <p className="font-body-md text-xs text-text-muted max-w-sm mb-4">
                No acquisition records match your criteria.
              </p>
              <Link to="/products" className="btn-primary text-xs px-6 py-2.5 rounded-sm">
                Explore Equipment
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {filteredOrders.map((order) => {
                const isCancelled = order.status === 'CANCELLED';
                const isConfirmed = order.status === 'CONFIRMED';

                return (
                  <div
                    key={order.orderId}
                    className="bg-surface-panel border border-border-subtle rounded-DEFAULT overflow-hidden card-hover"
                  >
                    {/* Header */}
                    <div className="bg-surface-charcoal border-b border-border-subtle p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono">
                        <div>
                          <p className="text-text-muted uppercase text-[10px] mb-0.5">ORDER PLACED</p>
                          <p className="text-primary font-medium">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Recent'}
                          </p>
                        </div>
                        <div>
                          <p className="text-text-muted uppercase text-[10px] mb-0.5">TOTAL ACQUISITION</p>
                          <p className="text-primary-fixed-dim font-bold text-sm">
                            ${Number(order.totalAmount).toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-text-muted uppercase text-[10px] mb-0.5">MANIFEST ID</p>
                          <p className="text-primary font-bold">#ORD-{order.orderId}</p>
                        </div>
                      </div>

                      {/* Status Chip */}
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-label-caps uppercase border ${
                            isConfirmed
                              ? 'bg-primary-fixed-dim/10 border-primary-fixed-dim text-primary-fixed-dim'
                              : isCancelled
                              ? 'bg-error/10 border-error text-error'
                              : 'bg-surface-variant border-border-subtle text-text-muted'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isConfirmed
                                ? 'bg-primary-fixed-dim animate-pulse'
                                : isCancelled
                                ? 'bg-error'
                                : 'bg-outline'
                            }`}
                          ></span>
                          <span>{order.status}</span>
                        </span>
                      </div>
                    </div>

                    {/* Items Section */}
                    <div className="p-4 md:p-6 flex flex-col md:flex-row gap-6 items-start justify-between">
                      <div className="flex flex-col gap-4 w-full md:w-2/3">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            <div className="w-14 h-14 bg-surface-charcoal border border-border-subtle rounded flex-shrink-0 flex items-center justify-center">
                              <span className="material-symbols-outlined text-text-muted">memory</span>
                            </div>
                            <div>
                              <h4 className="font-headline-md text-sm text-primary">{item.productName}</h4>
                              <p className="font-mono text-xs text-text-muted">
                                Qty: {item.quantity} &times; ${Number(item.priceAtPurchase).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="w-full md:w-auto flex md:flex-col gap-2 justify-end mt-4 md:mt-0">
                        {!isCancelled && (
                          <button
                            onClick={() => handleCancelOrder(order.orderId)}
                            disabled={cancellingId === order.orderId}
                            className="px-4 py-2 border border-error text-error text-xs font-mono rounded-sm hover:bg-error/10 transition-colors disabled:opacity-50"
                          >
                            {cancellingId === order.orderId ? 'Restoring Stock...' : 'Cancel Order'}
                          </button>
                        )}
                        <Link
                          to="/products"
                          className="px-4 py-2 bg-surface-charcoal border border-border-subtle text-primary text-xs font-mono rounded-sm hover:border-primary-fixed-dim text-center transition-colors"
                        >
                          Deploy Again
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default OrderHistory;

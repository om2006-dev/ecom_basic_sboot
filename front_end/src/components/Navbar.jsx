import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant h-20 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16 h-full flex justify-between items-center">
        {/* Brand Logo & Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-3 font-headline-md text-2xl font-bold tracking-tighter text-primary hover:opacity-90 transition-opacity"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsZfjx9vNU4e_8EVPAJ5Qby2I6cUn48Cs4cokdl5hpihMYH11f42SbP9wPNl-pzR8--lwY8SbLtct9FhQbkSY5Giso5HDISHYnQ0AU5Py8K0q30T0cnQ44RCGCgnOsFx87BdjNxT8ApBBamJzWorKI9dWwHMKyN0TwpxLL5MjATphnb8m0kqHRa0S0Z1tAtvM0nUyWmneAyFflZ0o2SzedxTKt9rk59LK8IWRvDbYh7hXzXfSFOE"
              alt="ENIGMA"
              className="w-8 h-8 rounded-sm object-contain"
            />
            <span>ENIGMA</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 font-label-caps text-xs tracking-wider">
            <Link
              to="/products"
              className={`transition-colors uppercase pb-1 ${
                isActive('/products')
                  ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim'
                  : 'text-primary hover:text-primary-fixed-dim'
              }`}
            >
              Hardware Arsenal
            </Link>
            {isAuthenticated && (
              <Link
                to="/orders"
                className={`transition-colors uppercase pb-1 ${
                  isActive('/orders')
                    ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim'
                    : 'text-primary hover:text-primary-fixed-dim'
                }`}
              >
                Order History
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                className={`transition-colors uppercase pb-1 flex items-center gap-1 ${
                  isActive('/admin') || location.pathname.startsWith('/admin')
                    ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim'
                    : 'text-[#8ffd00] hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
                Command Center
              </Link>
            )}
          </div>
        </div>

        {/* Right Actions: Cart & User Account */}
        <div className="flex items-center gap-4">
          {/* Shopping Cart Button */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative p-2 text-primary hover:text-primary-fixed-dim transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-fixed text-[#0a0a0a] text-[11px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Account Menu */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-DEFAULT bg-surface-charcoal border border-border-subtle hover:border-primary-fixed-dim transition-colors"
              >
                <span className="material-symbols-outlined text-primary-fixed-dim text-[20px]">
                  account_circle
                </span>
                <span className="hidden md:inline font-mono text-xs text-on-surface max-w-[120px] truncate">
                  {user?.username}
                </span>
                <span className="material-symbols-outlined text-xs text-text-muted">
                  expand_more
                </span>
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-surface-panel border border-border-subtle rounded-DEFAULT shadow-2xl py-2 z-50 animate-fadeIn"
                  onMouseLeave={() => setUserMenuOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-border-subtle">
                    <p className="text-xs font-label-caps text-text-muted">OPERATIVE</p>
                    <p className="font-mono text-xs text-primary truncate">{user?.username}</p>
                    <span className="inline-block mt-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface-variant text-primary-fixed-dim">
                      {user?.role}
                    </span>
                  </div>

                  <Link
                    to="/orders"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-xs font-mono text-on-surface hover:bg-surface-variant hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                    Order History
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-xs font-mono text-[#8ffd00] hover:bg-surface-variant transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">dashboard</span>
                      Admin Dashboard
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                      navigate('/auth');
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-mono text-error hover:bg-error/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                    Disconnect Session
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/auth"
              className="btn-primary text-xs px-4 py-2 rounded-sm flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">login</span>
              Access System
            </Link>
          )}

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary p-2"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-panel border-b border-border-subtle px-6 py-4 flex flex-col gap-4">
          <Link
            to="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="font-label-caps text-sm text-primary hover:text-primary-fixed-dim"
          >
            Hardware Arsenal
          </Link>
          {isAuthenticated && (
            <Link
              to="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label-caps text-sm text-primary hover:text-primary-fixed-dim"
            >
              Order History
            </Link>
          )}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label-caps text-sm text-primary-fixed-dim hover:text-white"
            >
              Admin Command Center
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

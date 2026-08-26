import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartApi } from '../api/cartApi';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ cartId: null, items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ cartId: null, items: [], totalAmount: 0 });
      return;
    }
    try {
      setLoading(true);
      const data = await cartApi.getCart();
      setCart(data || { cartId: null, items: [], totalAmount: 0 });
    } catch (err) {
      console.error('Failed to fetch cart', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      throw new Error('Please login to add items to your cart');
    }
    const updatedCart = await cartApi.addItem(productId, quantity);
    setCart(updatedCart);
    return updatedCart;
  };

  const removeItem = async (itemId) => {
    const updatedCart = await cartApi.removeItem(itemId);
    setCart(updatedCart);
    return updatedCart;
  };

  const clearCart = async () => {
    await cartApi.clearCart();
    setCart({ cartId: cart.cartId, items: [], totalAmount: 0 });
  };

  const itemCount = cart.items ? cart.items.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const value = {
    cart,
    itemCount,
    loading,
    refreshCart,
    addToCart,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

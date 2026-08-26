import api from './client';

export const cartApi = {
  // GET /cart
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data; // CartRespDTO { cartId, items, totalAmount }
  },

  // POST /cart/add -> { productId, quantity }
  addItem: async (productId, quantity = 1) => {
    const response = await api.post('/cart/add', { productId, quantity });
    return response.data;
  },

  // DELETE /cart/items/{itemId}
  removeItem: async (itemId) => {
    const response = await api.delete(`/cart/items/${itemId}`);
    return response.data;
  },

  // DELETE /cart/clear
  clearCart: async () => {
    const response = await api.delete('/cart/clear');
    return response.data;
  },
};

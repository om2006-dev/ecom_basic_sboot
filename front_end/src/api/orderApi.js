import api from './client';

export const orderApi = {
  // POST /orders/checkout -> { idempotencyKey }
  checkout: async (idempotencyKey) => {
    const response = await api.post('/orders/checkout', { idempotencyKey });
    return response.data; // OrderRespDTO
  },

  // GET /orders/history
  getOrderHistory: async () => {
    const response = await api.get('/orders/history');
    return response.data; // List<OrderRespDTO>
  },

  // POST /orders/{orderId}/cancel
  cancelOrder: async (orderId) => {
    const response = await api.post(`/orders/${orderId}/cancel`);
    return response.data; // OrderRespDTO
  },
};

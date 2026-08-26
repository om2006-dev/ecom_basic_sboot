import api from './client';

export const chatApi = {
  sendMessage: async (message) => {
    const response = await api.post('/api/chat', { message });
    return response.data; // { reply: "..." }
  },
};

import api from './client';

export const authApi = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data; // { token: "..." }
  },

  register: async (username, password) => {
    const response = await api.post('/register', { username, password });
    return response.data; // { id, username, role }
  },
};

import api from './client';

export const productApi = {
  // GET /getall -> returns List<Products>
  getAll: async () => {
    const response = await api.get('/getall');
    return response.data;
  },

  // GET /getProduct/{id} -> returns Products
  getById: async (id) => {
    const response = await api.get(`/getProduct/${id}`);
    return response.data;
  },

  // GET /search?keyword={keyword} -> returns List<ResponseProdDTO>
  search: async (keyword) => {
    const response = await api.get(`/search?keyword=${encodeURIComponent(keyword)}`);
    return response.data;
  },

  // POST /addProduct -> consumes multipart/form-data
  // parts: "product" (JSON) and "file" (MultipartFile)
  add: async (productData, imageFile) => {
    const formData = new FormData();
    const productBlob = new Blob([JSON.stringify(productData)], {
      type: 'application/json',
    });
    formData.append('product', productBlob);
    if (imageFile) {
      formData.append('file', imageFile);
    }

    const response = await api.post('/addProduct', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // PUT /update/{id} -> consumes multipart/form-data
  // parts: "Product" (JSON) and "Image" (MultipartFile, optional)
  update: async (id, productData, imageFile) => {
    const formData = new FormData();
    const productBlob = new Blob([JSON.stringify(productData)], {
      type: 'application/json',
    });
    formData.append('Product', productBlob);
    if (imageFile) {
      formData.append('Image', imageFile);
    }

    const response = await api.put(`/update/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // DELETE /delete/{id}
  delete: async (id) => {
    const response = await api.delete(`/delete/${id}`);
    return response.data;
  },
};

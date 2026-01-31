// // src/services/api.js
// const API_URL = 'http://localhost:5000/api/products';

// export const getProducts = async (category = '') => {
//   try {
//     const url = category ? `${API_URL}?category=${category}` : API_URL;
//     const res = await fetch(url);
//     if (!res.ok) throw new Error('Failed to fetch products');
//     return await res.json();
//   } catch (err) {
//     console.error(err);
//     return [];
//   }
// };

// export const createProduct = async (productData) => {
//   const res = await fetch(API_URL, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(productData)
//   });
//   if (!res.ok) throw new Error('Failed to add product');
//   return await res.json();
// };

// export const updateProduct = async (id, productData) => {
//   const res = await fetch(`${API_URL}/${id}`, {
//     method: 'PUT',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(productData)
//   });
//   if (!res.ok) throw new Error('Failed to update');
//   return await res.json();
// };

// export const deleteProduct = async (id) => {
//   const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
//   if (!res.ok) throw new Error('Failed to delete');
//   return await res.json();
// };
// src/services/api.js
// src/services/api.js

const API_URL = 'http://localhost:5000/api/products';
const ORDERS_URL = 'http://localhost:5000/api/orders';

// ────────────────────────────────────────────────
// Products APIs (NO CHANGE)
// ────────────────────────────────────────────────

// GET products
export const getProducts = async (category = '') => {
  try {
    const url = category ? `${API_URL}?category=${encodeURIComponent(category)}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || 'Failed to fetch products');
    }
    return await res.json();
  } catch (err) {
    console.error('getProducts error:', err);
    return [];
  }
};

// GET single product
export const getProductById = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return await res.json();
  } catch (err) {
    console.error('getProductById error:', err);
    return null;
  }
};

// CREATE product
export const createProduct = async (formData) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Upload failed' }));
    throw new Error(err.message);
  }

  return res.json();
};

// UPDATE product
export const updateProduct = async (id, formData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Update failed' }));
    throw new Error(err.message);
  }

  return res.json();
};

// DELETE product
export const deleteProduct = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
};

// ────────────────────────────────────────────────
// ✅ Orders APIs — GUEST CHECKOUT (UPDATED)
// ────────────────────────────────────────────────

// CREATE order (NO LOGIN REQUIRED)
export const createOrder = async (orderData) => {
  try {
    const res = await fetch(ORDERS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Order failed' }));
      throw new Error(err.message || 'Failed to place order');
    }

    return await res.json();
  } catch (err) {
    console.error('createOrder error:', err);
    throw err;
  }
};

// ADMIN / ALL ORDERS (Orders page)
export const getAllOrders = async () => {
  try {
    const res = await fetch(ORDERS_URL);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return await res.json();
  } catch (err) {
    console.error('getAllOrders error:', err);
    return [];
  }
};

// ⚠️ Optional — only if you add login later
export const getMyOrders = async (token) => {
  if (!token) return [];

  const res = await fetch(ORDERS_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
};

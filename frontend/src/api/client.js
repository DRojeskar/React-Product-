
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export const authHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getProducts = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/products?${query}`);
  return res.json();
};

export const getProduct = async (id) => {
  const res = await fetch(`${API_BASE}/products/${id}`);
  return res.json();
};

export const loginAdmin = async (email, password) => {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return res.json();
};

export const createProduct = async (formData) => {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: { ...authHeader() },
    body: formData
  });
  return res.json();
};

export const updateProduct = async (id, formData) => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "PUT",
    headers: { ...authHeader() },
    body: formData
  });
  return res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "DELETE",
    headers: { ...authHeader() }
  });
  return res.json();
};

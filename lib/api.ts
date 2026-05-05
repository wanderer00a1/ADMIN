const BASE_URL = 'https://dummyjson.com';

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json();
}

//users
export const fetchUsers = (limit = 10, skip = 0) =>
  apiFetch(`/users?limit=${limit}&skip=${skip}`);

export const fetchUserById = (id: number) =>
  apiFetch(`/users/${id}`);

export const searchUsers = (q: string, limit = 10, skip = 0) =>
  apiFetch(`/users/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`);

//products
export const fetchProducts = (limit = 10, skip = 0) =>
  apiFetch(`/products?limit=${limit}&skip=${skip}`);

export const fetchProductById = (id: number) =>
  apiFetch(`/products/${id}`);

export const searchProducts = (q: string, limit = 10, skip = 0) =>
  apiFetch(`/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`);

export const fetchProductsByCategory = (category: string, limit = 10, skip = 0) =>
  apiFetch(`/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`);

export const fetchCategories = () =>
  apiFetch<string[]>('/products/categories');

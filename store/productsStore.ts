import { create } from 'zustand';
import { Product, ProductsResponse } from '@/types/product';
import {
  fetchProducts,
  searchProducts,
  fetchProductsByCategory,
  fetchProductById,
  fetchCategories,
} from '@/lib/api';

interface ProductsState {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  search: string;
  category: string;
  categories: string[];
  loading: boolean;
  error: string | null;

 
  cache: Record<string, ProductsResponse>;

  setPage: (page: number) => void;
  setSearch: (q: string) => void;
  setCategory: (cat: string) => void;
  loadProducts: () => Promise<void>;
  loadCategories: () => Promise<void>;
  loadProductById: (id: number) => Promise<Product | null>;
}

const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  page: 0,
  limit: 10,
  search: '',
  category: '',
  categories: [],
  loading: false,
  error: null,
  cache: {},

  setPage: (page) => {
    set({ page });
    get().loadProducts();
  },

  setSearch: (search) => {
    set({ search, page: 0, category: '', cache: {} });
    get().loadProducts();
  },

  setCategory: (category) => {
    set({ category, page: 0, search: '', cache: {} });
    get().loadProducts();
  },

  loadProducts: async () => {
    const { page, limit, search, category, cache } = get();
    const cacheKey = `${search}:${category}:${page}`;

    if (cache[cacheKey]) {
      const cached = cache[cacheKey];
      set({ products: cached.products, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const skip = page * limit;
      let data: ProductsResponse;

      if (search) {
        data = await searchProducts(search, limit, skip) as ProductsResponse;
      } else if (category) {
        data = await fetchProductsByCategory(category, limit, skip) as ProductsResponse;
      } else {
        data = await fetchProducts(limit, skip) as ProductsResponse;
      }

      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: { ...state.cache, [cacheKey]: data },
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  loadCategories: async () => {
    if (get().categories.length > 0) return;
    try {
      const cats = await fetchCategories();
     
      const names = Array.isArray(cats)
        ? cats.map((c: any) => (typeof c === 'string' ? c : c.slug))
        : [];
      set({ categories: names });
    } catch {
      
    }
  },

  loadProductById: async (id) => {
    try {
      return await fetchProductById(id) as Product;
    } catch {
      return null;
    }
  },
}));

export default useProductsStore;

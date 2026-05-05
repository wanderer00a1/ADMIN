import { useCallback, useEffect } from 'react';
import useProductsStore from '@/store/productsStore';

export function useProducts() {
  const {
    products, total, page, limit, search, category, categories,
    loading, error,
    loadProducts, loadCategories, setPage, setSearch, setCategory,
  } = useProductsStore();

  useEffect(() => {
    if (products.length === 0) loadProducts();
    loadCategories();
  }, []); 

  const handlePageChange = useCallback(
    (_: unknown, newPage: number) => setPage(newPage),
    [setPage]
  );

  const handleSearch = useCallback(
    (q: string) => setSearch(q),
    [setSearch]
  );

  const handleCategory = useCallback(
    (cat: string) => setCategory(cat),
    [setCategory]
  );

  return {
    products, total, page, limit, search, category, categories,
    loading, error,
    handlePageChange, handleSearch, handleCategory,
  };
}

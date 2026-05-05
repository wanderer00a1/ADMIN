'use client';

import { Typography, Box } from '@mui/material';
import ProductsGrid from '@/components/products/ProductsGrid';
import { useProducts } from '@/hooks/useProducts';

export default function ProductsPage() {
  const {
    products, total, page, limit, search, category, categories, loading,
    handlePageChange, handleSearch, handleCategory,
  } = useProducts();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Products</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Browse, search and filter the product catalogue.
      </Typography>
      <ProductsGrid
        products={products}
        total={total}
        page={page}
        limit={limit}
        search={search}
        category={category}
        categories={categories}
        loading={loading}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onCategory={handleCategory}
      />
    </Box>
  );
}

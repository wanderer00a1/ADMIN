'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Box, CircularProgress, Typography } from '@mui/material';
import ProductDetail from '@/components/products/ProductDetail';
import useProductsStore from '@/store/productsStore';
import { Product } from '@/types/product';

export default function ProductDetailPage() {
  const { id } = useParams();
  const loadProductById = useProductsStore((s) => s.loadProductById);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await loadProductById(Number(id));
      setProduct(data);
      setLoading(false);
    }
    load();
  }, [id, loadProductById]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return <Typography>Product not found.</Typography>;
  }

  return <ProductDetail product={product} />;
}

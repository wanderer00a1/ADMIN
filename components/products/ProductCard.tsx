'use client';

import { memo } from 'react';
import Link from 'next/link';
import {
  Card, CardContent, CardMedia, Typography, Box, Rating, Chip,
} from '@mui/material';
import { Product } from '@/types/product';

interface Props {
  product: Product;
}


const ProductCard = memo(function ProductCard({ product }: Props) {
  return (
    <Card
      component={Link}
      href={`/dashboard/products/${product.id}`}
      sx={{
        textDecoration: 'none',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.15s, box-shadow 0.15s',
        '&:hover': { transform: 'translateY(-3px)', boxShadow: 6 },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={product.thumbnail}
        alt={product.title}
        sx={{ objectFit: 'contain', bgcolor: '#F8F9FA', p: 1 }}
      />
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Chip label={product.category} size="small" sx={{ alignSelf: 'flex-start', mb: 0.5 }} />
        <Typography variant="subtitle2" fontWeight={600} noWrap>
          {product.title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Rating value={product.rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">({product.rating})</Typography>
        </Box>
        <Typography variant="h6" color="primary.main" fontWeight={700} sx={{ mt: 'auto' }}>
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>
    </Card>
  );
});

export default ProductCard;

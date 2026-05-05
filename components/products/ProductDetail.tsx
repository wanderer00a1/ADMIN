'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Box, Button, Typography, Grid, Paper, Chip, Rating,
  Divider, IconButton, Avatar,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Product } from '@/types/product';

export default function ProductDetail({ product }: { product: Product }) {
  const [imgIndex, setImgIndex] = useState(0);
  const images = product.images?.length ? product.images : [product.thumbnail];

  const prev = () => setImgIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setImgIndex((i) => (i + 1) % images.length);

  return (
    <Box>
      <Button component={Link} href="/dashboard/products" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
        Back to Products
      </Button>

      <Paper sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3 }}>
        <Grid container spacing={4}>
          {/* Image carousel */}
          <Grid item xs={12} md={5}>
            <Box sx={{ position: 'relative', bgcolor: '#F8F9FA', borderRadius: 2, overflow: 'hidden' }}>
              <Box
                component="img"
                src={images[imgIndex]}
                alt={product.title}
                sx={{ width: '100%', height: 340, objectFit: 'contain', p: 2 }}
              />
              {images.length > 1 && (
                <>
                  <IconButton
                    onClick={prev}
                    size="small"
                    sx={{ position: 'absolute', left: 4, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                  >
                    <ArrowBackIosIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    onClick={next}
                    size="small"
                    sx={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', bgcolor: 'rgba(255,255,255,0.8)' }}
                  >
                    <ArrowForwardIosIcon fontSize="small" />
                  </IconButton>
                </>
              )}
            </Box>
            {/* Thumbnails */}
            <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
              {images.map((src, i) => (
                <Box
                  key={i}
                  component="img"
                  src={src}
                  alt=""
                  onClick={() => setImgIndex(i)}
                  sx={{
                    width: 56, height: 56, objectFit: 'contain',
                    borderRadius: 1, cursor: 'pointer', bgcolor: '#F8F9FA', p: 0.5,
                    border: '2px solid',
                    borderColor: i === imgIndex ? 'primary.main' : 'transparent',
                  }}
                />
              ))}
            </Box>
          </Grid>

          {/* Info */}
          <Grid item xs={12} md={7}>
            <Chip label={product.category} size="small" sx={{ mb: 1 }} />
            <Typography variant="h4" fontWeight={700} gutterBottom>{product.title}</Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>Brand: {product.brand}</Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Rating value={product.rating} precision={0.1} size="small" readOnly />
              <Typography variant="body2">({product.rating} / 5)</Typography>
            </Box>

            <Typography variant="h3" color="primary.main" fontWeight={800} gutterBottom>
              ${product.price.toFixed(2)}
            </Typography>
            {product.discountPercentage > 0 && (
              <Chip label={`${product.discountPercentage}% OFF`} color="error" size="small" sx={{ mb: 2 }} />
            )}

            <Typography variant="body1" color="text.secondary" mb={3}>{product.description}</Typography>

            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={1.5}>
              {[
                { icon: <LocalShippingIcon fontSize="small" />, label: product.shippingInformation },
                { icon: <VerifiedIcon fontSize="small" />, label: product.warrantyInformation },
              ].map(({ icon, label }) => (
                <Grid item xs={12} sm={6} key={label}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                    {icon}
                    <Typography variant="caption">{label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 2 }} />

            {/* Tags */}
            {product.tags?.length > 0 && (
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {product.tags.map((tag) => (
                  <Chip key={tag} label={`#${tag}`} size="small" variant="outlined" />
                ))}
              </Box>
            )}
          </Grid>
        </Grid>

        {/* Reviews */}
        {product.reviews?.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Divider sx={{ mb: 3 }} />
            <Typography variant="h6" gutterBottom>Customer Reviews</Typography>
            <Grid container spacing={2}>
              {product.reviews.map((review, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>
                        {review.reviewerName[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{review.reviewerName}</Typography>
                        <Rating value={review.rating} size="small" readOnly />
                      </Box>
                    </Box>
                    <Typography variant="body2" color="text.secondary">{review.comment}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

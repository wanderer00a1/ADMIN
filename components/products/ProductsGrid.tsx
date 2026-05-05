"use client";

import { memo, useCallback, useState } from "react";
import {
  Grid,
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
  Skeleton,
  Typography,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  search: string;
  category: string;
  categories: string[];
  loading: boolean;
  onPageChange: (e: unknown, page: number) => void;
  onSearch: (q: string) => void;
  onCategory: (cat: string) => void;
}

const ProductsGrid = memo(function ProductsGrid({
  products,
  total,
  page,
  limit,
  search,
  category,
  categories,
  loading,
  onPageChange,
  onSearch,
  onCategory,
}: Props) {
  const [searchInput, setSearchInput] = useState(search);
  const totalPages = Math.ceil(total / limit);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onSearch(searchInput);
    },
    [searchInput, onSearch],
  );

  return (
    <Box>
      <Box
        component="form"
        onSubmit={handleSearchSubmit}
        sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}
      >
        <TextField
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search products…"
          size="small"
          sx={{ flex: 1, minWidth: 200 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => onCategory(e.target.value)}
          >
            <MenuItem value="">All Categories</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Typography variant="body2" color="text.secondary" mb={2}>
        {loading ? "Loading…" : `${total} products`}
      </Typography>

      <Grid container spacing={2}>
        {loading ? (
          Array.from({ length: limit }).map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
              <Skeleton
                variant="rectangular"
                height={300}
                sx={{ borderRadius: 3 }}
              />
            </Grid>
          ))
        ) : products.length === 0 ? (
          <Grid item xs={12}>
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography color="text.secondary">No products found.</Typography>
            </Box>
          </Grid>
        ) : (
          products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))
        )}
      </Grid>

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={(e, p) => onPageChange(e, p - 1)}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
});

export default ProductsGrid;

import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { Grid, Box, CircularProgress, Typography } from "@mui/material";
import { useSnackbar } from "notistack";
import ProductCard from "./ProductCard";
import Cart from "./Cart";
import { config } from "../App";
import Header from "./Header";
import SearchIcon from "@mui/icons-material/Search";
import { TextField, InputAdornment } from "@mui/material";

const Products = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const debounceTimeout = useRef(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${config.endpoint}/products`);
      setProductList(response.data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      setError(true);
      enqueueSnackbar("Could not fetch products. Check that the backend is running, reachable and returns valid JSON.", { variant: "error" });
    }
  }, [enqueueSnackbar]);

  const performSearch = async (text) => {
    if (!text) {
      fetchProducts();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.get(`${config.endpoint}/products/search?value=${text}`);
      setProductList(response.data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      setProductList([]);
      setError(false);
    }
  };

  const debounceSearch = (event) => {
    const text = event.target.value;
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      performSearch(text);
    }, 500);
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div>
      <Header>
        <TextField
          className="search-desktop"
          size="small"
          fullWidth
          placeholder="Search for items/categories"
          onChange={debounceSearch}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
      </Header>

      {/* Hero image */}
      <Box sx={{ width: "100%", height: "250px", backgroundImage: "url('/assets/hero-image.png')", backgroundSize: "cover", backgroundPosition: "center", marginBottom: "20px" }}>
        {/* You can add overlay text here if needed */}
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
          <CircularProgress />
          <Box marginLeft={2}>
            <Typography variant="h6">Loading Products</Typography>
          </Box>
        </Box>
      ) : error ? null : productList.length === 0 ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
          <Typography variant="h6">No products found</Typography>
        </Box>
      ) : (
        <Grid container spacing={2} padding={2}>
          {productList.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <ProductCard product={product} handleAddToCart={() => {}} />
            </Grid>
          ))}
        </Grid>
      )}

      <Cart items={[]} />
    </div>
  );
};

export default Products;

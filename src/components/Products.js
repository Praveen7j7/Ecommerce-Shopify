import { Search, SentimentDissatisfied } from "@mui/icons-material";
import {
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
} from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import ProductCard from "./ProductCard"; // ✅ Importing ProductCard
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [debounceTimeout, setDebounceTimeout] = useState(0);

  useEffect(() => {
    performAPICall();
  }, []);

  const performAPICall = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${config.endpoint}/products`);
      setProducts(response.data);
      setError("");
    } catch (e) {
      setProducts([]);
      setError("Could not fetch products. Please check backend connectivity.");
    } finally {
      setLoading(false);
    }
  };

  const performSearch = async (text) => {
    if (!text) {
      performAPICall();
      return;
    }
    setLoading(true);
    try {
      const response = await axios.get(
        `${config.endpoint}/products/search?value=${text}`
      );
      setProducts(response.data);
      setError("");
    } catch (e) {
      setProducts([]);
      setError("No products found");
    } finally {
      setLoading(false);
    }
  };

  const debounceSearch = (event, timeout) => {
    const value = event.target.value;
    if (timeout) clearTimeout(timeout);
    const newTimeout = setTimeout(() => performSearch(value), 500);
    setDebounceTimeout(newTimeout);
  };

  return (
    <div>
      <Header>
        <TextField
          className="search-desktop"
          size="small"
          fullWidth
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search color="primary" />
              </InputAdornment>
            ),
          }}
          placeholder="Search for items/categories"
          name="search"
          onChange={(e) => debounceSearch(e, debounceTimeout)}
        />
      </Header>

      <TextField
        className="search-mobile"
        size="small"
        fullWidth
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search color="primary" />
            </InputAdornment>
          ),
        }}
        placeholder="Search for items/categories"
        name="search"
        onChange={(e) => debounceSearch(e, debounceTimeout)}
      />

      <Grid container>
        <Grid item className="product-grid">
          <Box className="hero">
            <p className="hero-heading">
              India’s <span className="hero-highlight">FASTEST DELIVERY</span> to your door step
            </p>
          </Box>
        </Grid>
      </Grid>

      <Box className="content">
        {loading ? (
          <Box className="loading">
            <CircularProgress />
            <p>Loading...</p>
          </Box>
        ) : error ? (
          <Box className="no-products">
            <SentimentDissatisfied />
            <p>{error}</p>
          </Box>
        ) : (
          <Grid container spacing={2} className="product-grid">
            {products.map((product) => (
              <Grid item xs={6} md={3} key={product._id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Footer />
    </div>
  );
};

export default Products;

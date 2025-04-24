import React, { useState, useEffect } from "react";
import { useSnackbar } from "notistack";
import axios from "axios";
import ProductCard from "./ProductCard";
import Cart from "./Cart";
import { config } from "../App"; // Import config from App.js
import { Grid } from "@mui/material";

const Products = () => {
  const [cartItems, setCartItems] = useState([]);
  const { enqueueSnackbar } = useSnackbar();
  const [products, setProducts] = useState([]);

  const addToCart = (product) => {
    const existingProduct = cartItems.find(item => item.productId === product._id);

    if (existingProduct) {
      enqueueSnackbar("Item already in cart. Use the cart sidebar to update quantity or remove item.", {
        variant: "warning",
      });
      return;
    }

    const newItem = { ...product, qty: 1 };
    setCartItems([...cartItems, newItem]);

    axios.post(`${config.endpoint}/cart`, { productId: product._id, qty: 1 })
      .then(response => {
        console.log("Product added to cart:", response);
      })
      .catch(error => {
        console.error("Error adding product to cart:", error);
        enqueueSnackbar("Failed to add item to cart", { variant: "error" });
      });
  };

  useEffect(() => {
    axios.get(`${config.endpoint}/products`)
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
        enqueueSnackbar("Could not fetch products", { variant: "error" });
      });
  }, [enqueueSnackbar]);

  return (
    <div>
      <Grid container spacing={2} padding={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
            <ProductCard product={product} handleAddToCart={addToCart} />
          </Grid>
        ))}
      </Grid>
      <Cart items={cartItems} />
    </div>
  );
};

export default Products;

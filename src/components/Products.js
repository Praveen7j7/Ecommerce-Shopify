import React, { useEffect, useState } from "react";
import { CircularProgress, Grid } from "@mui/material";
import { config } from "../App";
import axios from "axios";
import ProductCard from "./ProductCard";
import { useSnackbar } from "notistack";
import { generateCartItemsFrom } from "./Cart";
import { isItemInCart } from "./Cart";

const Products = ({ products, setProducts, items, setItems }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${config.endpoint}/products`);
      setProducts(res.data);
    } catch (err) {
      enqueueSnackbar("Failed to fetch products", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, qty, product) => {
    if (!localStorage.getItem("token")) {
      enqueueSnackbar("Login to add an item to the Cart", { variant: "warning" });
      return;
    }

    if (qty === 0) {
      const newCart = items.filter((item) => item.productId !== productId);
      setItems(newCart);
      return;
    }

    const alreadyInCart = isItemInCart(items, productId);
    if (qty === 1 && alreadyInCart) {
      enqueueSnackbar("Item already in cart. Use the cart sidebar to update quantity or remove item.", {
        variant: "warning",
      });
      return;
    }

    try {
      const res = await axios.post(
        `${config.endpoint}/cart`,
        { productId, qty },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      const updatedCart = generateCartItemsFrom(res.data, products);
      setItems(updatedCart);
    } catch (e) {
      enqueueSnackbar("Could not update cart. Try again later.", { variant: "error" });
    }
  };

  return (
    <Grid container spacing={2} mt={2}>
      {loading ? (
        <Grid item xs={12} display="flex" justifyContent="center">
          <CircularProgress />
        </Grid>
      ) : (
        products.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product._id}>
            <ProductCard
              product={product}
              handleAddToCart={addToCart}
              items={items}
            />
          </Grid>
        ))
      )}
    </Grid>
  );
};

export default Products;

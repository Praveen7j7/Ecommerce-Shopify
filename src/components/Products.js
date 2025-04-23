import React, { useState } from "react";
import { useSnackbar } from "notistack"; // for showing the snackbars
import axios from "axios";
import { Button } from "@mui/material";
import ProductCard from "./ProductCard";
import { Cart } from "./Cart";

const Products = () => {
  const [cartItems, setCartItems] = useState([]); // Cart state to store items
  const { enqueueSnackbar } = useSnackbar(); // For showing snackbar messages
  const [products, setProducts] = useState([]); // State for products

  // Add to Cart function
  const addToCart = (product) => {
    const existingProduct = cartItems.find(item => item.productId === product._id);

    if (existingProduct) {
      // If the product is already in the cart, show a warning message
      enqueueSnackbar("Item already in cart. Use the cart sidebar to update quantity or remove item.", {
        variant: "warning",
      });
      return;
    }

    // If the product is not in the cart, add it
    const newItem = { ...product, qty: 1 }; // Set initial quantity to 1
    setCartItems([...cartItems, newItem]);

    // Optionally, make a POST request to the server to add the product to the cart
    axios.post("/cart", { productId: product._id, qty: 1 })
      .then(response => {
        // Handle successful addition to cart (if needed)
        console.log("Product added to cart:", response);
      })
      .catch(error => {
        // Handle error
        console.error("Error adding product to cart:", error);
      });
  };

  // Load products data (you can replace this with the actual API call)
  React.useEffect(() => {
    axios.get("/products")
      .then(response => {
        setProducts(response.data); // Set products data
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <div>
      <div>
        {products.map(product => (
          <ProductCard key={product._id} product={product} handleAddToCart={addToCart} />
        ))}
      </div>
      <Cart items={cartItems} />
    </div>
  );
};

export default Products;

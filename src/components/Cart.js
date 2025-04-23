import React from "react";
import { Box } from "@mui/material";
import ItemQuantity from "./ItemQuantity"; // Component for handling quantity

export const generateCartItemsFrom = (cartData, productsData) => {
  return cartData.map(({ productId, qty }) => {
    const product = productsData.find((p) => p._id === productId);
    return { ...product, qty }; // Add the quantity to product data
  });
};

const Cart = ({ items }) => {
  return (
    <Box>
      {items.map((item) => (
        <Box key={item._id} display="flex" alignItems="flex-start" padding="1rem">
          <Box className="image-container" width="6rem" height="6rem">
            <img
              src={item.image}
              alt={item.name}
              width="100%"
              height="100%"
            />
          </Box>
          <Box display="flex" flexDirection="column" justifyContent="space-between" height="6rem" paddingX="1rem" flex="1">
            <div>{item.name}</div>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <ItemQuantity value={item.qty} readOnly /> {/* Show quantity */}
              <Box padding="0.5rem" fontWeight="700">
                ₹{item.cost * item.qty} {/* Show total cost */}
              </Box>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Cart;

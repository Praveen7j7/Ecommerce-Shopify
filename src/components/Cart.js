import { Box } from "@mui/material";
import ItemQuantity from "./ItemQuantity";
import React from "react";



/**
 * Returns the complete data on all products in cart by combining cart data with product data
 *
 * @param {Array} cartData - List of objects with productId and quantity
 * @param {Array} productsData - List of product objects
 * @returns {Array} Array of cart item objects with complete product info and quantity
 */
export const generateCartItemsFrom = (cartData, productsData) => {
  return cartData.map(({ productId, qty }) => {
    const product = productsData.find((p) => p._id === productId);
    return { ...product, qty };
  });
};

/**
 * Get the total cart value
 *
 * @param {Array} items - Array of cart item objects
 * @returns {Number} Total cart value
 */
export const getTotalCartValue = (items = []) => {
  return items.reduce((total, item) => total + item.cost * item.qty, 0);
};

const Cart = ({ products, cartItems }) => {
  const items = generateCartItemsFrom(cartItems, products);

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
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
            height="6rem"
            paddingX="1rem"
            flex="1"
          >
            <div>{item.name}</div>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <ItemQuantity
                value={item.qty}
                // readOnly or onChange props based on implementation
              />
              <Box padding="0.5rem" fontWeight="700">
                ${item.cost}
              </Box>
            </Box>
          </Box>
        </Box>
      ))}

      <Box display="flex" justifyContent="space-between" padding="1rem" fontWeight="700">
        <div>Total</div>
        <div>${getTotalCartValue(items)}</div>
      </Box>
    </Box>
  );
};

export default Cart;

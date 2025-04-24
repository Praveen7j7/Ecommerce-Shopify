import React from "react";
import {
  Box,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import ItemQuantity from "./ItemQuantity";
import { Link } from "react-router-dom";

/**
 * Generates complete cart item details by merging cart data and product data
 * @param { Array.<{ productId: String, qty: Number }> } cartData
 * @param { Array.<{ _id: String, name: String, cost: Number, image: String }> } products
 * @returns { Array.<{ _id: String, name: String, qty: Number, cost: Number, image: String }> }
 */
export const generateCartItemsFrom = (cartData, products) => {
  if (!cartData || !products) return [];
  return cartData.map((cartItem) => {
    const product = products.find((p) => p._id === cartItem.productId);
    return product ? { ...product, qty: cartItem.qty } : null;
  }).filter(Boolean);
};

/**
 * Calculates the total value of items in the cart
 * @param {Array.<{qty: Number, cost: Number}>} items
 * @returns {Number}
 */
export const getTotalCartValue = (items = []) =>
  items.reduce((total, item) => total + item.qty * item.cost, 0);

const Cart = ({ items = [], isLoggedIn, handleQuantityChange }) => {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  if (!isLoggedIn) return null;

  return (
    <Box
      width={isMdUp ? "25%" : "100%"}
      bgcolor="#E9F5E1"
      padding="1rem"
      mt={isMdUp ? 0 : 2}
    >
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Cart
      </Typography>

      {items.length === 0 ? (
        <Typography>Your cart is empty</Typography>
      ) : (
        <>
          {items.map((item) => (
            <Box
              key={item._id}
              display="flex"
              alignItems="flex-start"
              marginBottom="1rem"
            >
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
                <Typography>{item.name}</Typography>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <ItemQuantity
                    value={item.qty}
                    handleAdd={() =>
                      handleQuantityChange(item._id, item.qty + 1)
                    }
                    handleDelete={() =>
                      handleQuantityChange(item._id, item.qty - 1)
                    }
                    AddIcon={Add}
                    RemoveIcon={Remove}
                  />
                  <Box padding="0.5rem" fontWeight="700">
                    ${item.cost * item.qty}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}

          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            paddingY="1rem"
          >
            <Typography variant="subtitle1" fontWeight="bold">
              Total:
            </Typography>
            <Typography variant="subtitle1" fontWeight="bold">
              ${getTotalCartValue(items)}
            </Typography>
          </Box>

          <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/checkout"
            fullWidth
          >
            Checkout
          </Button>
        </>
      )}
    </Box>
  );
};

export default Cart;

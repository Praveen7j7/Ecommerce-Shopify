import React from "react";
import { Box, Button, Typography } from "@mui/material";
import ItemQuantity from "./ItemQuantity";
import { Link } from "react-router-dom";

const Cart = ({ items, setItems }) => {
  // Function to handle the quantity change
  const handleQuantity = (itemId, newQty) => {
    if (newQty < 1) return; // Prevent quantity from going below 1
    setItems((prevItems) =>
      prevItems.map((item) =>
        item._id === itemId ? { ...item, qty: newQty } : item
      )
    );
  };

  return (
    <Box>
      {items.length === 0 ? (
        <Typography variant="h6" padding="1rem">
          Your cart is empty
        </Typography>
      ) : (
        <>
          {items.map((item) => (
            <Box
              key={item._id}
              display="flex"
              alignItems="flex-start"
              padding="1rem"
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
                    handleAdd={() => handleQuantity(item._id, item.qty + 1)}
                    handleDelete={() =>
                      handleQuantity(item._id, item.qty - 1)
                    }
                    readOnly={false}
                  />
                  <Box padding="0.5rem" fontWeight="700">
                    ₹{item.cost * item.qty}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
          <Box textAlign="right" padding="1rem">
            <Button
              variant="contained"
              color="primary"
              component={Link}
              to="/checkout"
            >
              Checkout
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Cart;

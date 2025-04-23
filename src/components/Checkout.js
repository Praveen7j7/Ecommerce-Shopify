import { CreditCard, Delete } from "@mui/icons-material";
import { Button, Divider, Grid, Stack, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { config } from "../App";
import Cart, { getTotalCartValue } from "./Cart";
import Footer from "./Footer";
import Header from "./Header";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]); // Store cart items locally (or you can use localStorage)
  const [shippingAddress, setShippingAddress] = useState(""); // For shipping address
  const [paymentMethod, setPaymentMethod] = useState(""); // For payment method (wallet, credit card, etc.)
  const { enqueueSnackbar } = useSnackbar(); // For showing snackbars
  const history = useHistory(); // For navigating to different pages

  // Load cart data from localStorage or props (based on your app structure)
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  // Handle "Place Order" button click
  const handlePlaceOrder = () => {
    // Assuming payment is via wallet for simplicity
    if (getTotalCartValue(cartItems) > localStorage.getItem("balance")) {
      enqueueSnackbar("Insufficient funds in wallet!", { variant: "error" });
      return;
    }

    // Proceed with the order (you can integrate payment gateway API here)
    axios.post("/checkout", { cartItems, shippingAddress, paymentMethod })
      .then((response) => {
        enqueueSnackbar("Order placed successfully!", { variant: "success" });
        // Redirect to order confirmation page or reset cart
        history.push("/order-confirmation");
      })
      .catch((error) => {
        enqueueSnackbar("Failed to place the order. Please try again.", { variant: "error" });
      });
  };

  return (
    <>
      <Header />
      <Grid container>
        <Grid item xs={12} md={9}>
          <Box className="shipping-container" minHeight="100vh">
            <Typography color="#3C3C3C" variant="h4" my="1rem">
              Shipping
            </Typography>
            <TextField
              fullWidth
              label="Shipping Address"
              variant="outlined"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              sx={{ marginBottom: "1rem" }}
            />
            <Divider />
            <Typography color="#3C3C3C" variant="h4" my="1rem">
              Payment
            </Typography>
            <Typography color="#3C3C3C" my="1rem">
              Payment Method
            </Typography>
            <Divider />
            <TextField
              fullWidth
              label="Payment Method"
              variant="outlined"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              sx={{ marginBottom: "1rem" }}
            />
            <Box my="1rem">
              <Typography>Wallet</Typography>
              <Typography>
                Pay ₹{getTotalCartValue(cartItems)} of available ₹
                {localStorage.getItem("balance")}
              </Typography>
            </Box>
            <Button
              startIcon={<CreditCard />}
              variant="contained"
              onClick={handlePlaceOrder}
            >
              PLACE ORDER
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12} md={3} bgcolor="#E9F5E1">
          <Cart items={cartItems} isReadOnly />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
};

export default Checkout;

import React, { useState, useEffect } from "react";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useHistory, Link } from "react-router-dom";
import { Button, CircularProgress, Stack, TextField, Typography } from "@mui/material";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import "./Login.css";

const Login = () => {
  const { enqueueSnackbar } = useSnackbar();
  const history = useHistory();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      history.push("/");
    }
  }, [history]);

  const validateInput = (data) => {
    if (!data.username) {
      enqueueSnackbar("Username is a required field", { variant: "warning" });
      return false;
    }
    if (!data.password) {
      enqueueSnackbar("Password is a required field", { variant: "warning" });
      return false;
    }
    return true;
  };

  const login = async (formData) => {
    if (!validateInput(formData)) return;
    setLoading(true);
    try {
      const response = await axios.post(`${config.endpoint}/auth/login`, formData);
      enqueueSnackbar("Logged in successfully", { variant: "success" });
      persistLogin(response.data.token, response.data.username, response.data.balance);
      history.push("/");
    } catch (error) {
      if (error.response && error.response.status === 400) {
        enqueueSnackbar(error.response.data.message, { variant: "error" });
      } else {
        enqueueSnackbar(
          "Something went wrong. Check that the backend is running, reachable and returns valid JSON.",
          { variant: "error" }
        );
      }
    }
    setLoading(false);
  };

  const persistLogin = (token, username, balance) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    localStorage.setItem("balance", balance);
  };

  return (
    <Box display="flex" flexDirection="column" justifyContent="space-between" minHeight="100vh">
      <Header hasHiddenAuthButtons={!localStorage.getItem("token")} />
      <Box className="content">
        <Stack spacing={2} className="form">
          {/* ✅ Added Login title */}
          <h2>Login</h2>

          <TextField 
            label="Username" 
            variant="outlined" 
            fullWidth 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
          <TextField 
            label="Password" 
            type="password" 
            variant="outlined" 
            fullWidth 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
          <Button 
            variant="contained" 
            color="primary" 
            fullWidth 
            onClick={() => login({ username, password })} 
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "LOGIN TO QKART"}
          </Button>
          <Typography variant="body2" align="center">
            Don’t have an account? <Link to="/register">Register now</Link>
          </Typography>

          loading
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};

export default Login;

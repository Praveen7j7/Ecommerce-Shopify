// src/components/ItemQuantity.js

import { AddOutlined, RemoveOutlined } from "@mui/icons-material";
import { IconButton, Stack, Typography } from "@mui/material";
import React from "react";

/**
 * Component to display and manage the quantity of a product in the cart
 *
 * @param {Object} props
 * @param {number} props.value - The current quantity value
 * @param {Function} props.handleAdd - Function to increase quantity
 * @param {Function} props.handleDelete - Function to decrease quantity
 * @param {boolean} props.isReadOnly - If true, disables controls and only shows quantity
 *
 * @returns {JSX.Element}
 */
const ItemQuantity = ({ value, handleAdd, handleDelete, isReadOnly }) => {
  if (isReadOnly) {
    return (
      <Typography>Qty: {value}</Typography>
    );
  }

  return (
    <Stack direction="row" alignItems="center">
      <IconButton size="small" onClick={handleDelete}>
        <RemoveOutlined />
      </IconButton>
      <Typography>{value}</Typography>
      <IconButton size="small" onClick={handleAdd}>
        <AddOutlined />
      </IconButton>
    </Stack>
  );
};

export default ItemQuantity;

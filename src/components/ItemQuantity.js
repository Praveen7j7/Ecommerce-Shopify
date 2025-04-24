import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import RemoveOutlinedIcon from "@mui/icons-material/RemoveOutlined";

const ItemQuantity = ({ value, handleAdd, handleDelete, readOnly }) => {
  return (
    <Box display="flex" alignItems="center">
      {!readOnly && (
        <IconButton
          onClick={handleDelete}
          data-testid="RemoveOutlinedIcon"
          size="small"
        >
          <RemoveOutlinedIcon />
        </IconButton>
      )}
      <Typography paddingX="0.5rem" data-testid="item-qty">
        {value}
      </Typography>
      {!readOnly && (
        <IconButton onClick={handleAdd} size="small">
          <AddOutlinedIcon />
        </IconButton>
      )}
    </Box>
  );
};

export default ItemQuantity;

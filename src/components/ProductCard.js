import React from "react";
import { Button, Card, CardActions, Rating, CardContent, CardMedia, Typography } from "@mui/material";
import { AddShoppingCartOutlined } from "@mui/icons-material";

const ProductCard = ({ product, handleAddToCart }) => {
  return (
    <Card className="card">
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        height="200"
        sx={{ height: "100%", display: "flex", flexDirection: "column" }}
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {product.name}
        </Typography>
        {/* <Typography variant="body2" color="text.secondary">
          ₹{product.cost}
        </Typography> */}
        <Typography variant="body2" color="textPrimary" sx={{ fontWeight: "bold" }} mb={1}>
            ${product.cost}
          </Typography>

        {/* <Typography variant="body2" color="textSecondary">
  {"⭐".repeat(product.rating)} ({product.rating} stars)
</Typography> */}

<Rating name="read-only" value={product.rating} readOnly  />
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          fullWidth
          startIcon={<AddShoppingCartOutlined />}
          onClick={() => handleAddToCart(product)} // Trigger addToCart on button click
        >
          ADD TO CART
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;

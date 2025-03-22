// import {
//   AddOutlined,
//   RemoveOutlined,
//   ShoppingCart,
//   ShoppingCartOutlined,
// } from "@mui/icons-material";
// import { Button, IconButton, Stack } from "@mui/material";
// import { Box } from "@mui/system";
// import React from "react";
// import { useHistory } from "react-router-dom";
// import "./Cart.css";

// // Definition of Data Structures used
// /**
//  * @typedef {Object} Product - Data on product available to buy
//  * 
//  * @property {string} name - The name or title of the product
//  * @property {string} category - The category that the product belongs to
//  * @property {number} cost - The price to buy the product
//  * @property {number} rating - The aggregate rating of the product (integer out of five)
//  * @property {string} image - Contains URL for the product image
//  * @property {string} _id - Unique ID for the product
//  */

// /**
//  * @typedef {Object} CartItem -  - Data on product added to cart
//  * 
//  * @property {string} name - The name or title of the product in cart
//  * @property {string} qty - The quantity of product added to cart
//  * @property {string} category - The category that the product belongs to
//  * @property {number} cost - The price to buy the product
//  * @property {number} rating - The aggregate rating of the product (integer out of five)
//  * @property {string} image - Contains URL for the product image
//  * @property {string} productId - Unique ID for the product
//  */

// /**
//  * Returns the complete data on all products in cartData by searching in productsData
//  *
//  * @param { Array.<{ productId: String, qty: Number }> } cartData
//  *    Array of objects with productId and quantity of products in cart
//  * 
//  * @param { Array.<Product> } productsData
//  *    Array of objects with complete data on all available products
//  *
//  * @returns { Array.<CartItem> }
//  *    Array of objects with complete data on products in cart
//  *
//  */
// export const generateCartItemsFrom = (cartData, productsData) => {
// };

// /**
//  * Get the total value of all products added to the cart
//  *
//  * @param { Array.<CartItem> } items
//  *    Array of objects with complete data on products added to the cart
//  *
//  * @returns { Number }
//  *    Value of all items in the cart
//  *
//  */
// export const getTotalCartValue = (items = []) => {
// };


// /**
//  * Component to display the current quantity for a product and + and - buttons to update product quantity on cart
//  * 
//  * @param {Number} value
//  *    Current quantity of product in cart
//  * 
//  * @param {Function} handleAdd
//  *    Handler function which adds 1 more of a product to cart
//  * 
//  * @param {Function} handleDelete
//  *    Handler function which reduces the quantity of a product in cart by 1
//  * 
//  * 
//  */
// const ItemQuantity = ({
//   value,
//   handleAdd,
//   handleDelete,
// }) => {
// };

// /**
//  * Component to display the Cart view
//  * 
//  * @param { Array.<Product> } products
//  *    Array of objects with complete data of all available products
//  * 
//  * @param { Array.<Product> } items
//  *    Array of objects with complete data on products in cart
//  * 
//  * @param {Function} handleDelete
//  *    Current quantity of product in cart
//  * 
//  * 
//  */
// const Cart = ({
//   products,
//   items = [],
//   handleQuantity,
// }) => {

//   if (!items.length) {
//     return (
//       <Box className="cart empty">
//         <ShoppingCartOutlined className="empty-cart-icon" />
//         <Box color="#aaa" textAlign="center">
//           Cart is empty. Add more items to the cart to checkout.
//         </Box>
//       </Box>
//     );
//   }

//   return (
//     <>
//       <Box className="cart">
//         <Box
//           padding="1rem"
//           display="flex"
//           justifyContent="space-between"
//           alignItems="center"
//         >
//           <Box color="#3C3C3C" alignSelf="center">
//             Order total
//           </Box>
//           <Box
//             color="#3C3C3C"
//             fontWeight="700"
//             fontSize="1.5rem"
//             alignSelf="center"
//             data-testid="cart-total"
//           >
//             ${getTotalCartValue(items)}
//           </Box>
//         </Box>

//       </Box>
//     </>
//   );
// };

// export default Cart;
import {
  AddOutlined,
  RemoveOutlined,
  ShoppingCartOutlined,
} from "@mui/icons-material";
import { Button, IconButton, Stack } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
import "./Cart.css";

export const generateCartItemsFrom = (cartData, productsData) => {
  return cartData.map((cartItem) => {
    const product = productsData.find((p) => p._id === cartItem.productId);
    return product ? { ...product, qty: cartItem.qty } : null;
  }).filter(Boolean);
};

export const getTotalCartValue = (items = []) => {
  return items.reduce((total, item) => total + item.cost * item.qty, 0);
};

const ItemQuantity = ({ value, handleAdd, handleDelete }) => {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <IconButton size="small" onClick={handleDelete}>
        <RemoveOutlined />
      </IconButton>
      <Box>{value}</Box>
      <IconButton size="small" onClick={handleAdd}>
        <AddOutlined />
      </IconButton>
    </Stack>
  );
};

const Cart = ({ items = [], handleQuantity }) => {
  if (!items.length) {
    return (
      <Box className="cart empty">
        <ShoppingCartOutlined className="empty-cart-icon" />
        <Box color="#aaa" textAlign="center">
          Cart is empty. Add more items to the cart to checkout.
        </Box>
      </Box>
    );
  }

  return (
    <Box className="cart">
      {items.map((item) => (
        <Box key={item._id} className="cart-item">
          <img src={item.image} alt={item.name} className="cart-item-image" />
          <Box className="cart-item-details">
            <Box className="cart-item-name">{item.name}</Box>
            <Box className="cart-item-price">${item.cost}</Box>
            <ItemQuantity
              value={item.qty}
              handleAdd={() => handleQuantity(item._id, item.qty + 1)}
              handleDelete={() => handleQuantity(item._id, item.qty - 1)}
            />
          </Box>
        </Box>
      ))}
      <Box className="cart-total">
        <Box>Order total:</Box>
        <Box className="cart-total-value">${getTotalCartValue(items)}</Box>
      </Box>
      <Button variant="contained" color="primary" fullWidth>
        Checkout
      </Button>
    </Box>
  );
};

export default Cart;

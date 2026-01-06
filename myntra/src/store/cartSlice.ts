
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  brand?: string;
  category?: string;
  rating?: number;
  reviews?: number;
  originalPrice?: number;
  discount?: string;
  size?: number; // optional size
}

interface CartItem extends Product {
  quantity: number;
  size: number; // always exists in cart
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
  const newItem = action.payload;
  const existingItem = state.items.find(
    (item) => item.id === newItem.id && item.size === newItem.size
  );

  if (existingItem) {
    // Item already exists, increase quantity
    existingItem.quantity += 1;
  } else {
    // New item, add to cart
    state.items.push({ ...newItem, quantity: 1 });
  }
},
    removeFromCart: (state, action: PayloadAction<{ id: number; size: number }>) => {
      state.items = state.items.filter(
        (p) => !(p.id === action.payload.id && p.size === action.payload.size)
      );
    },
    increaseQuantity: (state, action: PayloadAction<{ id: number; size: number }>) => {
      const item = state.items.find(
        (p) => p.id === action.payload.id && p.size === action.payload.size
      );
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action: PayloadAction<{ id: number; size: number }>) => {
      const item = state.items.find(
        (p) => p.id === action.payload.id && p.size === action.payload.size
      );
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    clearCart: (state) => {
      state.items = [];
    },
    // 🔹 NEW: Set cart items from backend
    setCartItems: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  increaseQuantity, 
  decreaseQuantity, 
  clearCart, 
  setCartItems  // 🔹 export it
} = cartSlice.actions;
export default cartSlice.reducer;


// const cartSlice = createSlice({
//   name: 'cart',
//   initialState,
//   reducers: {
//     addToCart: (state, action: PayloadAction<Product>) => {
//       const size = action.payload.size ?? 0; // default 0 if undefined
//       const exists = state.items.find(
//         (p) => p.id === action.payload.id && p.size === size
//       );
//       if (exists) {
//         exists.quantity += 1;
//       } else {
//         state.items.push({ ...action.payload, quantity: 1, size });
//       }
//     },
//     removeFromCart: (state, action: PayloadAction<{ id: number; size: number }>) => {
//       state.items = state.items.filter(
//         (p) => !(p.id === action.payload.id && p.size === action.payload.size)
//       );
//     },
//     increaseQuantity: (state, action: PayloadAction<{ id: number; size: number }>) => {
//       const item = state.items.find(
//         (p) => p.id === action.payload.id && p.size === action.payload.size
//       );
//       if (item) item.quantity += 1;
//     },
//     decreaseQuantity: (state, action: PayloadAction<{ id: number; size: number }>) => {
//       const item = state.items.find(
//         (p) => p.id === action.payload.id && p.size === action.payload.size
//       );
//       if (item && item.quantity > 1) item.quantity -= 1;
//     },
//     clearCart: (state) => {
//       state.items = [];
//     },
//   },
// });

// export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
//   cartSlice.actions;
// export default cartSlice.reducer;

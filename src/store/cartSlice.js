import { createSlice } from '@reduxjs/toolkit';

/*
  Cart item example:
  {
    id: 'food-1',
    category: 'food' | 'event' | 'cab' | 'hotel',
    name: 'Pizza',
    price: 12,
    qty: 2,
    image: '/path/to/image'
  }
*/

const initialState = {
  items: [],
  totalQty: 0,
  totalAmount: 0,
};

const calcTotals = (state) => {
  state.totalQty = state.items.reduce((sum, i) => sum + i.qty, 0);
  state.totalAmount = state.items.reduce((sum, i) => sum + i.qty * i.price, 0);
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        existing.qty += item.qty || 1;
      } else {
        state.items.push({ ...item, qty: item.qty || 1 });
      }
      calcTotals(state);
    },
    removeItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
      calcTotals(state);
    },
    increaseQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty += 1;
      calcTotals(state);
    },
    decreaseQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item && item.qty > 1) item.qty -= 1;
      calcTotals(state);
    },
    clearCart: () => initialState,
  },
});

export const {
  addItem,
  removeItem,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;

import { createSlice, nanoid } from '@reduxjs/toolkit';

/*
  Structure:
  {
    food: [{id, name, price, image}],
    event: [...],
    cab:   [...],
    hotel: [...]
  }
*/

const initialState = {
  food: [
    { id: nanoid(), name: 'Pizza', price: 12, image: '/img/pizza.jpg' },
    { id: nanoid(), name: 'Burger', price: 8, image: '/img/burger.jpg' },
  ],
  event: [
    { id: nanoid(), name: 'Comedy Show', price: 20, image: '/img/comedy.jpg' },
  ],
  cab: [],
  hotel: [],
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    addItem: {
      reducer(state, action) {
        const { category, item } = action.payload;
        state[category].push(item);
      },
      prepare(category, item) {
        return { payload: { category, item: { ...item, id: nanoid() } } };
      },
    },
    updateItem: (state, action) => {
      const { category, item } = action.payload;
      const idx = state[category].findIndex((i) => i.id === item.id);
      if (idx >= 0) state[category][idx] = item;
    },
    deleteItem: (state, action) => {
      const { category, id } = action.payload;
      state[category] = state[category].filter((i) => i.id !== id);
    },
  },
});

export const { addItem, updateItem, deleteItem } = itemsSlice.actions;
export default itemsSlice.reducer;

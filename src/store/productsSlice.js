import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   allItems: [],
//   categoryItems: {}, // { men: [...], women: [...], kids: [...] }
//   selectedCategory: "all",
// };

const productsSlice = createSlice({
  name: "products",
  initialState: {
    allItems: [],
    categoryItems: {}, // { men: [], women: [], kids: [] }
    selectedCategory: "all",
  },
  reducers: {
    setAllProducts: (state, action) => {
      state.allItems = action.payload;
    },
    setCategoryProducts: (state, action) => {
      // Replace the entire object to ensure reactivity
      state.categoryItems = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    clearProducts: (state) => {
      state.allItems = [];
      state.categoryItems = {};
      state.selectedCategory = "all";
    },
  },
});

export const {
  setAllProducts,
  setCategoryProducts,
  setSelectedCategory,
  clearProducts,
} = productsSlice.actions;

export default productsSlice.reducer;

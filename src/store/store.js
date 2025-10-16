import { configureStore } from "@reduxjs/toolkit";
import darkModeReducer from "./darkModeSlice";
import productsReducer from "./productsSlice";
import userReducer from "./userSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    darkMode: darkModeReducer,
    products: productsReducer,
  },
});

export default store;

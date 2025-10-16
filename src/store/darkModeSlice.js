import { createSlice } from "@reduxjs/toolkit";

// Load from localStorage if available
const storedDark = localStorage.getItem("darkMode") === "true";

const initialState = {
  value: storedDark || false,
};

const darkModeSlice = createSlice({
  name: "darkMode",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.value = !state.value;
      localStorage.setItem("darkMode", state.value);
    },
    setDarkMode: (state, action) => {
      state.value = action.payload;
      localStorage.setItem("darkMode", state.value);
    },
  },
});

export const { toggleDarkMode, setDarkMode } = darkModeSlice.actions;
export default darkModeSlice.reducer;

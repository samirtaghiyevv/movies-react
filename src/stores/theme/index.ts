import { createSlice } from "@reduxjs/toolkit";

interface ThemeState {
  theme: "light" | "dark" | "system";
}

const initialState: ThemeState = {
  theme:
    (localStorage.getItem("theme") as "light" | "dark" | "system") || "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    _setTheme(state, action) {
      state.theme = action.payload;
      localStorage.setItem("theme", action.payload);
    },
  },
});

export const { _setTheme } = themeSlice.actions;
export default themeSlice.reducer;

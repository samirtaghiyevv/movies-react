import { createSlice } from "@reduxjs/toolkit";

interface LanguageState {
  language: string;
}

const initialState: LanguageState = {
  language: localStorage.getItem("language") || "en-US",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    _setLanguage(state, action) {
      state.language = action.payload;
      localStorage.setItem("language", action.payload);
    },
  },
});

export const { _setLanguage } = languageSlice.actions;
export default languageSlice.reducer;

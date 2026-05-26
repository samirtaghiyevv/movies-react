import { configureStore } from "@reduxjs/toolkit";
import theme from "./theme";
import sidebar from "./sidebar";
import language from "./language";
import modal from "./modal";

export const store = configureStore({
  reducer: {
    theme,
    sidebar,
    language,
    modal,
  },
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

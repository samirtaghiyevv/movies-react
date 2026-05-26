import { _setTheme } from ".";
import { store } from "..";

export const setTheme = (theme: "light" | "dark" | "system") => {
  store.dispatch(_setTheme(theme));
};

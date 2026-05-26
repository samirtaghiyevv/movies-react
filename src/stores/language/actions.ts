import { _setLanguage } from ".";
import { store } from "..";

export const setLanguage = (language: string) => {
  store.dispatch(_setLanguage(language));
};

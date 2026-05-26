import { useSelector } from "react-redux";
import type { RootState } from "..";

export const useLanguage = () =>
  useSelector((state: RootState) => state.language.language);

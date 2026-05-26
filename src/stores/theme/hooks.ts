import { useSelector } from "react-redux";
import type { RootState } from "..";

export const useTheme = () =>
  useSelector((state: RootState) => state.theme.theme);

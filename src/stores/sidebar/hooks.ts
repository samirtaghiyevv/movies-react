import { useSelector } from "react-redux";
import type { RootState } from "..";

export const useSidebar = () =>
  useSelector((state: RootState) => state.sidebar.open);

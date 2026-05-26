import { _setSidebarOpen } from ".";
import { store } from "..";

export const setSidebarOpen = (open: boolean) => {
  store.dispatch(_setSidebarOpen(open));
};

import { createSlice } from "@reduxjs/toolkit";

interface SidebarState {
  open: boolean;
}

const initialState: SidebarState = {
  open: false,
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    _setSidebarOpen(state, action) {
      state.open = action.payload;
    },
  },
});

export const { _setSidebarOpen } = sidebarSlice.actions;
export default sidebarSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

interface ModalState {
  modal: string | null;
}

const initialState: ModalState = {
  modal: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    _openModal: (state, action) => {
      state.modal = action.payload;
    },
    _closeModal: (state) => {
      state.modal = null;
    },
  },
});

export const { _openModal, _closeModal } = modalSlice.actions;
export default modalSlice.reducer;

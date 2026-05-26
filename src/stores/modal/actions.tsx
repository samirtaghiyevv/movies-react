import { _closeModal, _openModal } from ".";
import { store } from "..";

export const openModal = (modal: string) => store.dispatch(_openModal(modal));
export const closeModal = () => store.dispatch(_closeModal());

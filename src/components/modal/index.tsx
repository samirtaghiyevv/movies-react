import type { FC } from "react";
import modals from "../../modals";

interface ModalProps {
  modal: string;
}

const Modal: FC<ModalProps> = ({ modal }) => {
  const currentModal = modals.find((m) => m.name === modal);

  return (
    <div className="fixed inset-0 bg-white/20 dark:bg-black/20 backdrop-blur-sm flex items-center justify-center z-200">
      {currentModal && <currentModal.element />}
    </div>
  );
};

export default Modal;

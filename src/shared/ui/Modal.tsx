import { useEffect, useState, type ReactNode } from "react";
import ReactModal from "react-modal";

export function Modal({
  isOpen,
  onRequestClose,
  ariaLabel,
  children,
}: {
  isOpen: boolean;
  onRequestClose: () => void;
  ariaLabel: string;
  children: ReactNode;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setModalOpen(isOpen);
  }, [isOpen]);

  return (
    <ReactModal
      isOpen={modalOpen}
      onRequestClose={onRequestClose}
      contentLabel={ariaLabel}
      className="shared-modal"
      overlayClassName="shared-modal__overlay"
      shouldCloseOnEsc
      shouldCloseOnOverlayClick
      preventScroll
    >
      {children}
    </ReactModal>
  );
}

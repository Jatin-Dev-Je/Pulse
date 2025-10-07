import { useModalContext } from "@/context/ModalProvider";

export function useModal() {
  const { isOpen, open, close } = useModalContext();

  return {
    isOpen,
    open,
    close,
    toggle: () => (isOpen ? close() : open()),
  };
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, description, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      event.preventDefault();
      onCloseRef.current();
    }

    dialog.showModal();
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      dialog.close();
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      aria-describedby={description ? "modal-description" : undefined}
      aria-labelledby="modal-title"
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      ref={dialogRef}
    >
      <div className="modal">
        <Button
          aria-label="Close dialog"
          autoFocus
          className="modal__close"
          onClick={onClose}
          variant="ghost"
        >
          <Icon name="x" size={18} />
        </Button>
        <div className="modal__icon">
          <Icon name="sparkles" size={22} />
        </div>
        <h2 id="modal-title">{title}</h2>
        {description && <p id="modal-description">{description}</p>}
        {children}
      </div>
    </dialog>
  );
}

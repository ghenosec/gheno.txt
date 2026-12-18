"use client";

import { useEffect, useId, useRef } from "react";
import Icon from "./Icon";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "md" | "lg";
};

/** Janela modal sobre <dialog> nativo: foco preso, Esc fecha e o foco volta ao gatilho. */
export default function Modal({ open, onClose, title, subtitle, children, footer, size = "lg" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // Clique no fundo (fora da janela) fecha.
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-full p-3 backdrop:backdrop-blur-[2px] sm:p-6"
      style={{ maxWidth: size === "lg" ? "64rem" : "42rem" }}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-lg border border-line bg-surface text-fg shadow-window sm:max-h-[calc(100dvh-3rem)]">
          <header className="flex items-center gap-3 border-b border-line bg-raised/60 px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="truncate text-sm font-semibold">
                {title}
              </h2>
              {subtitle && <p className="truncate text-xs text-muted">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela"
              className="rounded p-1.5 text-muted transition-colors hover:bg-raised hover:text-fg"
            >
              <Icon name="close" />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-4 py-3">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}

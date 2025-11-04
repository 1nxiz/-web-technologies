import { type PropsWithChildren, type ReactNode, useEffect } from "react";
import s from "./Modal.module.scss";

interface Props {
  open: boolean;
  title?: string;
  onClose: () => void;
  footer?: ReactNode; 
}

export default function Modal({
  open,
  title,
  onClose,
  footer,
  children,
}: PropsWithChildren<Props>) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={s.backdrop} onMouseDown={onClose}>
      <div className={s.panel} onMouseDown={(e) => e.stopPropagation()}>
        {title && <div className={s.header}>{title}</div>}
        <div className={s.body}>{children}</div>
        {footer && <div className={s.footer}>{footer}</div>}
      </div>
    </div>
  );
}

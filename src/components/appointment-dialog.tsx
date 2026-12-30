"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import { AppointmentForm } from "./appointment-form";

const AppointmentContext = createContext<
  ((trigger: HTMLButtonElement) => void) | null
>(null);

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const previousOverflow = useRef<string | null>(null);

  function restorePage() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(
    () => () => {
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
      }
    },
    [],
  );

  function openDialog(button: HTMLButtonElement) {
    if (!dialog.current || dialog.current.open) return;
    trigger.current = button;
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current.showModal();
  }

  return (
    <AppointmentContext.Provider value={openDialog}>
      {children}
      <dialog
        ref={dialog}
        className="appointment-dialog"
        aria-labelledby="appointment-form-heading"
        aria-describedby="appointment-description"
        onClose={restorePage}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const fields = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          );
          const first = fields[0];
          const last = fields[fields.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          ) {
            dialog.current?.close();
          }
        }}
      >
        <div className="appointment-dialog-toolbar">
          <span>REMEDIUM LAW FIRM</span>
          <button
            className="appointment-close"
            type="button"
            aria-label="Close appointment form"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
        </div>
        <AppointmentForm />
      </dialog>
    </AppointmentContext.Provider>
  );
}

export function AppointmentButton({
  children = "Book an appointment",
  className = "button",
  onClick,
}: {
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const openDialog = useContext(AppointmentContext);
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={(event) => {
        onClick?.();
        openDialog?.(event.currentTarget);
      }}
    >
      {children}
      <ArrowUpRight size={17} />
    </button>
  );
}

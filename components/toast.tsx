"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/icon";

export type ToastVariant = "success" | "error";

export type ToastMessage = {
  variant: ToastVariant;
  title: string;
  message: string;
};

export function Toast({
  toast,
  onClose,
  dismissLabel = "Dismiss",
  duration = 6000,
}: {
  toast: ToastMessage | null;
  onClose: () => void;
  dismissLabel?: string;
  duration?: number;
}) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!toast || duration <= 0) return;
    const timer = window.setTimeout(() => closeRef.current(), duration);
    return () => window.clearTimeout(timer);
  }, [toast, duration]);

  if (!toast) return null;

  const success = toast.variant === "success";

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex justify-center sm:inset-x-auto sm:bottom-6 sm:right-6 sm:justify-end"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        role={success ? "status" : "alert"}
        className={`toast-enter pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-lg border bg-surface-card/95 p-4 pr-12 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md ${
          success ? "border-primary/35" : "border-error/35"
        }`}
      >
        <span
          className={`absolute inset-x-0 top-0 h-0.5 ${success ? "bg-primary" : "bg-error"}`}
          aria-hidden="true"
        />
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              success ? "bg-primary text-on-primary" : "bg-error text-on-error"
            }`}
          >
            <Icon name={success ? "checkCircle" : "close"} className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-title text-title-md text-on-surface">{toast.title}</p>
            <p className="mt-1 font-body text-body-sm text-on-surface-muted">{toast.message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={dismissLabel}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-on-surface-muted transition-colors duration-state-change hover:bg-surface-alt hover:text-on-surface"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

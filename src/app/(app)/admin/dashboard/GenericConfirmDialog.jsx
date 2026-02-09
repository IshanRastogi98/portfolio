"use client";

import { dangerBtn, genericBtn } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";

export default function GenericConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  payload,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  isLoading = false,
  variant = "danger",
}) {
  const cancelRef = useRef(null);

  // Close on ESC and Focus Management
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    const timeoutId = setTimeout(() => cancelRef.current?.focus(), 50);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(timeoutId);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      aria-modal="true"
      role="dialog"
      onClick={onClose}

    >
      <div
        className="
          w-full max-w-md rounded-2xl
          bg-white dark:bg-zinc-900
          border border-black/10 dark:border-white/10
          shadow-2xl flex flex-col overflow-hidden
        "
      >
        {/* Content */}
        <div className="p-6 space-y-3">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            {description}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 px-6 py-4 bg-zinc-50/50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className={cn(genericBtn, "w-full sm:w-auto h-11 sm:h-10")} // Full width on mobile
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => onConfirm(payload)}
            className={cn(
              "inline-flex items-center justify-center gap-2 transition-all w-full sm:w-auto h-11 sm:h-10",
              variant === "danger" ? dangerBtn :
                variant === "success" ? "rounded-xl bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20" :
                  genericBtn
            )}
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

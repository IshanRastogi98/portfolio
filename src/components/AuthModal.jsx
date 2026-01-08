// components/ui/AuthModal.tsx
"use client";

import { X } from "lucide-react";

export function AuthModal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-6">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-300 hover:text-white"
        >
          <X size={18} />
        </button>

        <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>

        {children}
      </div>
    </div>
  );
}

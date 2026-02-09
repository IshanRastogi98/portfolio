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
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#0b0d12]/90 backdrop-blur-xl border border-white/5 shadow-2xl p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white via-zinc-200 to-zinc-400 mb-6">{title}</h2>

        {children}
      </div>
    </div>
  );
}

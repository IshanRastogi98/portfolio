"use client";

import { X } from "lucide-react";
import TimelineForm from "./TimelineForm";
import { motion } from "framer-motion";

export default function TimelineDialog({ open, onClose, item, onSaved }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-5xl h-[90vh] rounded-3xl bg-[#0f1115] border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
                <TimelineForm
                    initialData={item}
                    onCancel={onClose}
                    onSaved={(data) => {
                        onSaved(data);
                        onClose();
                    }}
                />
            </motion.div>
        </div>
    );
}

"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import TimelineCard from "./TimelineCard";
import TimelineDialog from "./TimelineDialog";
import { AnimatePresence, motion } from "framer-motion";
import GenericConfirmDialog from "../GenericConfirmDialog";
import { toast } from "sonner";
import { deleteTimeline } from "@/lib/firestore/write/timeline";
import DashboardHeader from "@/components/admin/DashboardHeader";

export default function TimelineClient({ timelineFetched }) {
    const [items, setItems] = useState(timelineFetched || []);
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(null);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async (dataId) => {
        setIsDeleting(true);
        // optimistic ui
        const previousItems = [...items];
        setItems((prev) => prev.filter((p) => p.id !== dataId));

        try {
            await deleteTimeline(dataId);
            toast.success("Entry deleted successfully");
        } catch (error) {
            // revert
            setItems(previousItems);
            toast.error(error?.message || "Failed to delete entry");
        } finally {
            setIsDeleting(false);
            setConfirmDialogOpen(null);
        }
    };

    return (
        <div className="space-y-8">
            <DashboardHeader
                title="Timeline Manager"
                description="Control experience, journey, and ordering."
                backUrl="/admin/dashboard"
            >
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                        setEditing(null);
                        setOpen(true);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold shadow-[0_10px_20px_rgba(168,85,247,0.2)] hover:shadow-[0_15px_30px_rgba(168,85,247,0.3)] transition-all"
                >
                    <Plus className="h-5 w-5" />
                    Add Entry
                </motion.button>
            </DashboardHeader>

            {/* List */}
            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white/2 border border-white/5 rounded-3xl">
                    <div className="h-20 w-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                        <Plus className="h-10 w-10 text-white/20" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">No Timeline Entries Found</h3>
                    <p className="text-gray-400">Get started by creating your first milestone.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {items
                            .sort((a, b) => (a.timeline?.order || 0) - (b.timeline?.order || 0))
                            .map((item) => (
                                <TimelineCard
                                    key={item.id}
                                    item={item}
                                    onEdit={(itm) => {
                                        setEditing(itm);
                                        setOpen(true);
                                    }}
                                    onDelete={() => {
                                        setConfirmDialogOpen(item);
                                    }}
                                />
                            ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Sheet / Dialog */}
            <AnimatePresence>
                {open && (
                    <TimelineDialog
                        open={open}
                        onClose={() => setOpen(false)}
                        item={editing}
                        onSaved={(updated) => {
                            setItems((prev) =>
                                editing
                                    ? prev.map((p) => (p.id === updated.id ? updated : p))
                                    : [updated, ...prev]
                            );
                        }}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {!!confirmDialogOpen && (
                    <GenericConfirmDialog
                        isOpen={confirmDialogOpen ? true : false}
                        onClose={() => setConfirmDialogOpen(null)}
                        onConfirm={handleDelete}
                        payload={confirmDialogOpen.id}
                        title="Delete Entry?"
                        description={`Are you sure you want to delete "${confirmDialogOpen.role} at ${confirmDialogOpen.company}"? This action cannot be undone.`}
                        confirmLabel="Delete Entry"
                        isLoading={isDeleting}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

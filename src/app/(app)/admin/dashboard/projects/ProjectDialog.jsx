"use client";
import { useEffect, useRef } from "react";
import ProjectForm from "./ProjectForm";

export default function ProjectDialog({ open, onClose, project, onSaved }) {
  const cancelRef = useRef(null);

  // Close on ESC and Focus Management
  // useEffect(() => {
  //   if (!open) return;

  //   const onKeyDown = (e) => {
  //     if (e.key === "Escape") onClose();
  //   };

  //   window.addEventListener("keydown", onKeyDown);

  //   return () => {
  //     window.removeEventListener("keydown", onKeyDown);
  //   };
  // }, [open, onClose]);
  console.log("open state", open);
  if (!open) return null;

  return (
    <div
      // onClick={onClose}
      className="fixed inset-0 z-50 flex p-8 items-center justify-center bg-black/30 backdrop-blur-sm h-screen"
    >
      <div className="w-full max-w-3xl rounded-2xl bg-white dark:bg-zinc-900 px-4 py-8 max-h-[80vh] flex flex-col items-center justify-center">
        <ProjectForm
          initialData={project}
          onCancel={onClose}
          cancelRef={cancelRef}
          onSaved={(data) => {
            onSaved(data);
            onClose();
          }}
        />
      </div>
    </div>
  );
}

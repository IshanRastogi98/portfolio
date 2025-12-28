"use client";

import React, { useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bold, Italic, Code, List, Heading1, Heading2 } from "lucide-react";

export default function MarkdownEditor({ value, onChange }) {
  const textareaRef = useRef(null);

  /* ---------------------------------- */
  /* Helpers */
  /* ---------------------------------- */

  function insertAtCursor(before, after = "") {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selectedText = value.slice(start, end);
    const newText =
      value.slice(0, start) +
      before +
      (selectedText || "") +
      after +
      value.slice(end);

    onChange(newText);

    // Restore cursor position
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + before.length,
        start + before.length + selectedText.length
      );
    });
  }

  function insertLine(prefix) {
    insertAtCursor(`\n${prefix} `);
  }

  /* ---------------------------------- */
  /* UI */
  /* ---------------------------------- */

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 items-center rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-3 py-2">
        <ToolbarButton onClick={() => insertLine("#")}>
          <Heading1 size={16} />
        </ToolbarButton>

        <ToolbarButton onClick={() => insertLine("##")}>
          <Heading2 size={16} />
        </ToolbarButton>

        <Divider />

        <ToolbarButton onClick={() => insertAtCursor("**", "**")}>
          <Bold size={16} />
        </ToolbarButton>

        <ToolbarButton onClick={() => insertAtCursor("*", "*")}>
          <Italic size={16} />
        </ToolbarButton>

        <ToolbarButton onClick={() => insertAtCursor("`", "`")}>
          <Code size={16} />
        </ToolbarButton>

        <Divider />

        <ToolbarButton onClick={() => insertLine("-")}>
          <List size={16} />
        </ToolbarButton>
      </div>

      {/* Editor + Preview */}
      <div
        className="
    grid w-full gap-6
    grid-cols-[minmax(400px,520px)]
    md:grid-cols-[minmax(300px,520px)_minmax(300px,520px)]
  "
      >
        {/* Editor */}
        <div className="min-w-0">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={14}
            placeholder="Write markdown here..."
            className="
            w-full rounded-xl border border-black/10 dark:border-white/10
            bg-white/60 dark:bg-zinc-900/60 backdrop-blur
            px-4 py-3 text-sm font-mono
            focus:outline-none focus:ring-2 focus:ring-indigo-500
            resize-none
          "
          />
        </div>
        {/* Preview */}

        <div
          className="
            rounded-xl border border-black/10 dark:border-white/10
            bg-white/50 dark:bg-zinc-900/50 backdrop-blur
            px-5 py-4 text-sm justify-stretch w-full
            prose prose-zinc dark:prose-invert
            overflow-y-auto min-h-[350px]
          "
        >
          {value ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
          ) : (
            <p className="text-zinc-400 italic">Nothing to preview yet…</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- */
/* Small UI components */
/* ---------------------------------- */

function ToolbarButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        inline-flex items-center justify-center
        h-9 w-9 rounded-lg
        hover:bg-black/5 dark:hover:bg-white/10
        transition
      "
    >
      {children}
    </button>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-1" />;
}

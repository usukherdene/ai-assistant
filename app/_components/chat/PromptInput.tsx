
"use client";

import { useState } from "react";
import { ArrowUp, Image as ImageIcon, MessageSquare } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
};

export const PromptInput = ({ mode }: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");
  const { send, pending } = useWorkspaceContext();

  const isImage = mode === "image";
  const ModeIcon = isImage ? ImageIcon : MessageSquare;

  const handleSubmit = async () => {
    if (!prompt.trim() || pending) return;

    const success = await send(prompt);

    if (success) {
      setPrompt("");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[704px]">
      <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-[#132725] p-4">

        <Textarea
          placeholder={isImage ? "Describe an image..." : "Ask anything…"}
          value={prompt}
          maxLength={8000}
          disabled={pending}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit();
            }
          }}
          className="h-20 min-h-20 max-h-20 resize-none border-0 bg-transparent p-2 text-base leading-6 text-zinc-100 shadow-none outline-none placeholder:text-zinc-500 focus-visible:border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />

        <div className="flex h-9 items-center justify-between gap-3 px-1">

          <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400">
            <ModeIcon size={16} className="shrink-0" />
            <span className="truncate">
              {isImage
                ? "Image generation"
                : "AI Assistant · Enter to send, Shift + Enter for a new line"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!prompt.trim() || pending}
            className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5eead4] px-4 text-sm font-semibold text-[#042f2e] transition-colors hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? (
              <span className="size-[18px] animate-spin rounded-full border-2 border-teal-900/20 border-t-teal-900" />
            ) : (
              <ArrowUp size={18} />
            )}
            {isImage ? "Generate" : "Send"}
          </button>

        </div>
      </div>
    </div>
  );
};


"use client";

import { useEffect, useRef } from "react";
import { Orbit } from "lucide-react";
import { PromptInput } from "./PromptInput";
import { Welcome } from "./Welcome";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

export const ChatContent = () => {
  const { turns, pending, error } = useWorkspaceContext();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [turns, pending, error]);

  if (turns.length === 0) {
    return (
      <main className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto bg-[#091414] px-5">
        <Welcome>
          {error && (
            <div
              role="alert"
              className="mx-auto mb-4 flex min-h-[46px] w-full max-w-[704px] items-center rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              Unable to connect. Please check your internet connection and try again.
            </div>
          )}

          <PromptInput mode="chat" />
        </Welcome>
      </main>
    );
  }

  const lastTurn = turns[turns.length - 1];

  return (
    <main className="flex h-[calc(100dvh-56px)] min-h-0 flex-1 flex-col bg-[#091414]">
      {/* Messages */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-10">
        <div className="mx-auto flex w-full max-w-[704px] flex-col gap-6">
          {turns.map((turn) => (
            <div key={turn.id} className="flex flex-col gap-6">
              {/* User message */}
              {turn.prompt && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-t-3xl rounded-bl-3xl rounded-br-md bg-[#134e4a]/50 px-5 py-[14px]">
                    <p className="whitespace-pre-wrap text-base leading-7 text-zinc-100">
                      {turn.prompt}
                    </p>
                  </div>
                </div>
              )}

              {/* Assistant response */}
              {(turn.answer || (pending && turn.id === lastTurn.id)) && (
                <div className="flex items-start gap-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#5eead4]/20 bg-[#5eead4]/10">
                    <Orbit size={20} className="text-teal-300" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-sm font-medium tracking-wide text-zinc-300">
                      AI Assistant
                    </p>

                    {turn.answer ? (
                      <p className="whitespace-pre-wrap text-base leading-7 text-zinc-200">
                        {turn.answer}
                      </p>
                    ) : (
                      <div className="flex items-center gap-3 py-2">
                        <span className="size-5 animate-spin rounded-full border-2 border-teal-300/20 border-t-teal-300" />
                        <span className="text-sm text-zinc-500">
                          Thinking...
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {error && (
            <div
              role="alert"
              className="flex min-h-[46px] items-center rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              Unable to connect. Please check your internet connection and try again.
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Prompt */}
      <div className="sticky bottom-0 z-20 shrink-0 bg-[#091414] px-5 pb-5 pt-4">
        <PromptInput mode="chat" />
      </div>
    </main>
  );
};

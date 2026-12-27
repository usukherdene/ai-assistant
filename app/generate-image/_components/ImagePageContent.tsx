
"use client";

import type { PropsWithChildren } from "react";
import { Download, Image as ImageIcon } from "lucide-react";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending, error } = useWorkspaceContext();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        {/* Left: Image prompt */}
        <section className="space-y-6">
          <div>
            <p className="text-sm font-semibold text-teal-300">
              Image studio
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Bring an idea to life.
            </h1>

            <p className="mt-4 max-w-lg leading-7 text-zinc-400">
              Describe what you’d like to see. Generate your own image and
              download it to keep a copy.
            </p>
          </div>

          {children}

          {error && (
  <div
    role="alert"
    className="flex min-h-[46px] items-center rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
  >
    {error}
  </div>
)}
        </section>

        {/* Right: Generated image */}
        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>

          <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]">
            {image ? (
              <>
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="max-h-[560px] w-full max-w-[560px] rounded-2xl object-contain"
                />

                <div className="mt-4 flex w-full items-center justify-between gap-4">
                  <p className="min-w-0 truncate text-sm text-zinc-400">
                    {image.prompt}
                  </p>

                  <a
                    href={image.url}
                    download="generated-image.png"
                    className="flex shrink-0 items-center gap-2 rounded-xl bg-teal-400 px-4 py-3 text-sm font-medium text-[#062522] transition-colors hover:bg-teal-300"
                  >
                    <Download size={17} />
                    Download
                  </a>
                </div>
              </>
            ) : pending ? (
              <div className="flex flex-col items-center gap-4">
                <span className="size-9 animate-spin rounded-full border-[3px] border-teal-300/20 border-t-teal-300" />
                <p className="text-sm text-zinc-400">
                  Creating your image...
                </p>
              </div>
            ) : (
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
                  <ImageIcon className="text-teal-300" size={22} />
                </div>

                <p className="font-medium text-zinc-200">
                  No image available
                </p>

                <p className="text-sm leading-6 text-zinc-500">
                  Describe an image and click Generate to create your first image.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

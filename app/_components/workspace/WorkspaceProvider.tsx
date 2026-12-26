"use client";

import { useChat } from "@ai-sdk/react";
import { generateAssistantImage } from "@/app/actions";
import { usePathname } from "next/navigation";
import { createContext, PropsWithChildren, useContext, useState } from "react";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error(
      "useWorkspaceContext must be used inside WorkspaceProvider.",
    );
  }

  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);

  const { messages, sendMessage, status } = useChat();
  console.log(messages);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();

    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generateImage = await generateAssistantImage(prompt);
        setIsGeneratingImage(false);
        setImage(generateImage);
      } else {
        await sendMessage({ text: prompt });
      }

      return true;
    } catch {
      return true;
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        turns: [],
        image,
        pending: isGeneratingImage,
        send,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

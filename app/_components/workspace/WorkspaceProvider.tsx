"use client";

import { UIMessage, useChat } from "@ai-sdk/react";
import { generateAssistantImage } from "@/app/actions";
import { usePathname } from "next/navigation";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import { chatTransport } from "@/app/lib/server-chat-transport";
import { UIDataTypes, UITools } from "ai";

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

  const { messages, sendMessage, status } = useChat({
    transport: chatTransport,
  });

  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;

  const turns = getChatTurns(messages);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();

    if (!prompt) return false;

    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setImage(generatedImage);
      } else {
        await sendMessage({ text: prompt });
      }

      return true;
    } catch (error) {
      console.error("Send failed:", error);
      return false;
    } finally {
      if (isImagePage) {
        setIsGeneratingImage(false);
      }
    }
  };

  const workspace: Workspace = {
    turns,
    pending,
    image,
    send,
  };

  return (
    <WorkspaceContext.Provider value={workspace}>
      {children}
    </WorkspaceContext.Provider>
  );
};

function getChatTurns(
  messages: UIMessage<unknown, UIDataTypes, UITools>[],
): ChatTurn[] {
  const turns: ChatTurn[] = [];

  for (let index = 0; index < messages.length; index++) {
    const message = messages[index];
    const content = message.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("");

    if (message.role === "user") {
      const answer =
        messages[index + 1]?.role === "assistant"
          ? messages[index + 1].parts
              .filter((part) => part.type === "text")
              .map((part) => part.text)
              .join("")
          : "";

      turns.push({
        id: message.id,
        prompt: content,
        answer,
      });

      if (answer) {
        index++;
      }
    } else if (message.role === "assistant") {
      turns.push({
        id: message.id,
        prompt: "",
        answer: content,
      });
    }
  }

  return turns;
}

"use server";

import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  generateImage,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

// Chat streaming
export const streamChat = async ({
  messages,
}: {
  messages: UIMessage[];
}) => {
  const convertedMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: openai.chat("gpt-6-luna"),
    messages: convertedMessages,
  });

  return toUIMessageStream({
    stream: result.stream,
  });
};

// Image generation
export const generateAssistantImage = async (
  prompt: string,
): Promise<GenerateImage> => {
  const result = await generateImage({
    model: openai.image("gpt-image-2.6-flare"),
    prompt,
    size: "1024x1024",
    providerOptions: {
      openai: {
        outputFormat: "png",
      },
    },
  });

  return {
    url: `data:image/png;base64,${result.images[0].base64}`,
    prompt,
  };
};
"use server";

import {
  suggestCaption,
  type SuggestCaptionInput,
  type SuggestCaptionOutput,
} from "@/ai/flows/suggest-caption";

class AiError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AiError";
    }
}

export async function generateCaptionAction(
  input: SuggestCaptionInput
): Promise<SuggestCaptionOutput> {
  try {
    const result = await suggestCaption(input);
    if (!result.caption || !result.anecdote) {
        throw new AiError("AI failed to generate a complete response.");
    }
    return result;
  } catch (error) {
    console.error("Error in generateCaptionAction: ", error);
    // Re-throw a generic error to not expose sensitive details to the client.
    throw new Error("Failed to generate caption due to a server error.");
  }
}

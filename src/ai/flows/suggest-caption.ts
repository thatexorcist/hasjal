'use server';

/**
 * @fileOverview An AI agent that suggests captions for photos.
 *
 * - suggestCaption - A function that takes a photo and returns caption suggestions.
 * - SuggestCaptionInput - The input type for the suggestCaption function.
 * - SuggestCaptionOutput - The return type for the suggestCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCaptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestCaptionInput = z.infer<typeof SuggestCaptionInputSchema>;

const SuggestCaptionOutputSchema = z.object({
  caption: z.string().describe('A suggested caption for the photo.'),
  anecdote: z.string().describe('A romantic anecdote related to the photo.'),
});
export type SuggestCaptionOutput = z.infer<typeof SuggestCaptionOutputSchema>;

export async function suggestCaption(input: SuggestCaptionInput): Promise<SuggestCaptionOutput> {
  return suggestCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCaptionPrompt',
  input: {schema: SuggestCaptionInputSchema},
  output: {schema: SuggestCaptionOutputSchema},
  prompt: `You are a creative assistant helping users craft engaging captions and romantic anecdotes for their photos.

  Based on the photo provided, suggest a caption and a short romantic anecdote.

  Photo: {{media url=photoDataUri}}
  Caption:
  Anecdote:`,
});

const suggestCaptionFlow = ai.defineFlow(
  {
    name: 'suggestCaptionFlow',
    inputSchema: SuggestCaptionInputSchema,
    outputSchema: SuggestCaptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

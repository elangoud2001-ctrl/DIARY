'use server';
/**
 * @fileOverview Analyzes the sentiment of a diary entry.
 *
 * - analyzeDiaryEntrySentiment - A function that handles the sentiment analysis process.
 * - AnalyzeDiaryEntrySentimentInput - The input type for the analyzeDiaryEntrySentiment function.
 * - AnalyzeDiaryEntrySentimentOutput - The return type for the analyzeDiaryEntrySentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDiaryEntrySentimentInputSchema = z.object({
  diaryEntry: z.string().describe('The diary entry to analyze.'),
});
export type AnalyzeDiaryEntrySentimentInput = z.infer<
  typeof AnalyzeDiaryEntrySentimentInputSchema
>;

const AnalyzeDiaryEntrySentimentOutputSchema = z.object({
  sentiment: z
    .string()
    .describe(
      'The sentiment of the diary entry (e.g., positive, negative, neutral).'
    ),
  score: z
    .number()
    .describe(
      'A numerical score representing the sentiment strength. Ranges from -1 (very negative) to 1 (very positive).'
    ),
});
export type AnalyzeDiaryEntrySentimentOutput = z.infer<
  typeof AnalyzeDiaryEntrySentimentOutputSchema
>;

export async function analyzeDiaryEntrySentiment(
  input: AnalyzeDiaryEntrySentimentInput
): Promise<AnalyzeDiaryEntrySentimentOutput> {
  return analyzeDiaryEntrySentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDiaryEntrySentimentPrompt',
  input: {schema: AnalyzeDiaryEntrySentimentInputSchema},
  output: {schema: AnalyzeDiaryEntrySentimentOutputSchema},
  prompt: `Analyze the sentiment of the following diary entry and provide a sentiment label and a numerical score.

Diary Entry: {{{diaryEntry}}}

Respond in the following JSON format:
{
  "sentiment": "sentiment label",
  "score": sentiment score
}`,
});

const analyzeDiaryEntrySentimentFlow = ai.defineFlow(
  {
    name: 'analyzeDiaryEntrySentimentFlow',
    inputSchema: AnalyzeDiaryEntrySentimentInputSchema,
    outputSchema: AnalyzeDiaryEntrySentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

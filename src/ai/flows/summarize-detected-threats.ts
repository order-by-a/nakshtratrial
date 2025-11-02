'use server';

/**
 * @fileOverview Summarizes detected threats within a specified timeframe.
 *
 * - summarizeDetectedThreats - A function that summarizes detected threats.
 * - SummarizeDetectedThreatsInput - The input type for the summarizeDetectedThreats function.
 * - SummarizeDetectedThreatsOutput - The return type for the summarizeDetectedThreats function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDetectedThreatsInputSchema = z.object({
  timeframe: z
    .string()
    .describe(
      'The timeframe for which to summarize detected threats. Examples: past hour, past day, past week.'
    ),
  threatData: z.string().describe('JSON array of detected threat objects.'),
});

export type SummarizeDetectedThreatsInput = z.infer<
  typeof SummarizeDetectedThreatsInputSchema
>;

const SummarizeDetectedThreatsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the detected threats within the specified timeframe.'
    ),
});

export type SummarizeDetectedThreatsOutput = z.infer<
  typeof SummarizeDetectedThreatsOutputSchema
>;

export async function summarizeDetectedThreats(
  input: SummarizeDetectedThreatsInput
): Promise<SummarizeDetectedThreatsOutput> {
  return summarizeDetectedThreatsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDetectedThreatsPrompt',
  input: {schema: SummarizeDetectedThreatsInputSchema},
  output: {schema: SummarizeDetectedThreatsOutputSchema},
  prompt: `You are a security analyst tasked with summarizing detected threats.\n\n  Given the following timeframe: {{{timeframe}}}\n  And the following threat data: {{{threatData}}}\n\n  Provide a concise summary of the detected threats within the specified timeframe. Focus on the overall security posture and significant events. Do not include dates or times in the summary.\n  The response should be less than 200 words.\n  `,
});

const summarizeDetectedThreatsFlow = ai.defineFlow(
  {
    name: 'summarizeDetectedThreatsFlow',
    inputSchema: SummarizeDetectedThreatsInputSchema,
    outputSchema: SummarizeDetectedThreatsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

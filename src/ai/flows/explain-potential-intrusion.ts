'use server';

/**
 * @fileOverview This file defines a Genkit flow for explaining why a log entry was classified as a potential intrusion.
 *
 * - explainPotentialIntrusion - A function that takes a log entry and returns an explanation of why it was classified as a potential intrusion.
 * - ExplainPotentialIntrusionInput - The input type for the explainPotentialIntrusion function.
 * - ExplainPotentialIntrusionOutput - The return type for the explainPotentialIntrusion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPotentialIntrusionInputSchema = z.object({
  logEntry: z.string().describe('The log entry to explain.'),
  intrusionClassification: z.string().describe('The classification of the log entry as a potential intrusion.'),
});
export type ExplainPotentialIntrusionInput = z.infer<typeof ExplainPotentialIntrusionInputSchema>;

const ExplainPotentialIntrusionOutputSchema = z.object({
  explanation: z.string().describe('The explanation of why the log entry was classified as a potential intrusion.'),
});
export type ExplainPotentialIntrusionOutput = z.infer<typeof ExplainPotentialIntrusionOutputSchema>;

export async function explainPotentialIntrusion(input: ExplainPotentialIntrusionInput): Promise<ExplainPotentialIntrusionOutput> {
  return explainPotentialIntrusionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPotentialIntrusionPrompt',
  input: {schema: ExplainPotentialIntrusionInputSchema},
  output: {schema: ExplainPotentialIntrusionOutputSchema},
  prompt: `You are an expert security analyst. You are given a log entry and its classification as a potential intrusion. Explain why the log entry was classified as a potential intrusion, referencing specific parts of the log entry where possible.\n\nLog Entry: {{{logEntry}}}\nClassification: {{{intrusionClassification}}}`,
});

const explainPotentialIntrusionFlow = ai.defineFlow(
  {
    name: 'explainPotentialIntrusionFlow',
    inputSchema: ExplainPotentialIntrusionInputSchema,
    outputSchema: ExplainPotentialIntrusionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

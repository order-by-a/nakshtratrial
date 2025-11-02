'use server';

/**
 * @fileOverview Automatically retrains the intrusion detection model on new log data.
 *
 * - automaticallyRetrainModel - A function that handles the model retraining process.
 * - AutomaticallyRetrainModelInput - The input type for the automaticallyRetrainModel function.
 * - AutomaticallyRetrainModelOutput - The return type for the automaticallyRetrainModel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticallyRetrainModelInputSchema = z.object({
  newLogData: z
    .string()
    .describe('New system log data to retrain the intrusion detection model.'),
});
export type AutomaticallyRetrainModelInput = z.infer<
  typeof AutomaticallyRetrainModelInputSchema
>;

const AutomaticallyRetrainModelOutputSchema = z.object({
  retrainingStatus: z
    .string()
    .describe(
      'Status of the model retraining process (e.g., success, failure, in progress).' + 'ERROR'
    ),
  modelAccuracy: z
    .number()
    .optional()
    .describe('The accuracy of the model after retraining.'),
});
export type AutomaticallyRetrainModelOutput = z.infer<
  typeof AutomaticallyRetrainModelOutputSchema
>;

export async function automaticallyRetrainModel(
  input: AutomaticallyRetrainModelInput
): Promise<AutomaticallyRetrainModelOutput> {
  return automaticallyRetrainModelFlow(input);
}

const automaticallyRetrainModelPrompt = ai.definePrompt({
  name: 'automaticallyRetrainModelPrompt',
  input: {schema: AutomaticallyRetrainModelInputSchema},
  output: {schema: AutomaticallyRetrainModelOutputSchema},
  prompt: `You are an AI model retraining system, designed to improve the accuracy of an intrusion detection system.

  You will analyze the new system log data provided and determine if retraining is necessary based on the content of the logs.
  If retraining is needed, provide a status update and the model accuracy after retraining.
  If retraining is not needed, explain why.

  New Log Data: {{{newLogData}}}

  Respond with a JSON object conforming to the following schema:
  ${JSON.stringify(AutomaticallyRetrainModelOutputSchema.describe())}`,
});

const automaticallyRetrainModelFlow = ai.defineFlow(
  {
    name: 'automaticallyRetrainModelFlow',
    inputSchema: AutomaticallyRetrainModelInputSchema,
    outputSchema: AutomaticallyRetrainModelOutputSchema,
  },
  async input => {
    // Here you would integrate with your actual ML model retraining pipeline.
    // This is a placeholder for the actual model retraining logic.
    // For now, we just pass the input to a prompt to generate a response.

    const {output} = await automaticallyRetrainModelPrompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview AI-powered recommendation tool to identify the best time to order restock items for branches using sales history and predicted demands.
 *
 * - aiRestockAlert - A function that handles the AI restock alert process.
 * - AiRestockAlertInput - The input type for the aiRestockAlert function.
 * - AiRestockAlertOutput - The return type for the aiRestockAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiRestockAlertInputSchema = z.object({
  branchId: z.number().describe('The ID of the branch to analyze.'),
  salesHistory: z.string().describe('Sales history data for the branch, as JSON.'),
  predictedDemand: z.string().describe('Predicted demand data for the branch, as JSON.'),
});
export type AiRestockAlertInput = z.infer<typeof AiRestockAlertInputSchema>;

const AiRestockAlertOutputSchema = z.object({
  restockRecommendation: z
    .string()
    .describe(
      'A recommendation for the best time to order restock items, based on sales history and predicted demand.'
    ),
});
export type AiRestockAlertOutput = z.infer<typeof AiRestockAlertOutputSchema>;

export async function aiRestockAlert(input: AiRestockAlertInput): Promise<AiRestockAlertOutput> {
  return aiRestockAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRestockAlertPrompt',
  input: {schema: AiRestockAlertInputSchema},
  output: {schema: AiRestockAlertOutputSchema},
  prompt: `You are an AI assistant that analyzes sales history and predicted demand to recommend the best time to order restock items for a branch.

Analyze the following sales history and predicted demand data for branch ID {{{branchId}}}:

Sales History: {{{salesHistory}}}
Predicted Demand: {{{predictedDemand}}}

Based on this data, provide a clear and concise recommendation for the best time to order restock items to minimize stockouts and optimize inventory levels.

Restock Recommendation:`,
});

const aiRestockAlertFlow = ai.defineFlow(
  {
    name: 'aiRestockAlertFlow',
    inputSchema: AiRestockAlertInputSchema,
    outputSchema: AiRestockAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview This file defines a Genkit flow for enhancing a lawyer's profile
 * by assigning relevant expertise badges based on their biography.
 *
 * - enhanceLawyerProfile - Analyzes a biography to suggest expertise badges.
 * - LawyerProfileInput - The input type for the enhanceLawyerProfile flow.
 * - LawyerProfileOutput - The return type for the enhanceLawyerProfile flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LawyerProfileInputSchema = z.object({
  biography: z.string().describe("The lawyer's professional biography."),
  availableBadges: z
    .array(z.string())
    .describe('A list of available expertise badges to choose from.'),
});
export type LawyerProfileInput = z.infer<typeof LawyerProfileInputSchema>;

const LawyerProfileOutputSchema = z.object({
  expertiseBadges: z
    .array(z.string())
    .describe(
      'A list of 1 to 3 relevant badges from the available options that best match the lawyer\'s biography.'
    ),
});
export type LawyerProfileOutput = z.infer<typeof LawyerProfileOutputSchema>;

export async function enhanceLawyerProfile(
  input: LawyerProfileInput
): Promise<LawyerProfileOutput> {
  return lawyerProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lawyerProfilePrompt',
  input: { schema: LawyerProfileInputSchema },
  output: { schema: LawyerProfileOutputSchema },
  prompt: `You are an expert legal recruiter. Analyze the following lawyer biography and select up to 3 of the most relevant expertise badges from the provided list.

Biography:
{{{biography}}}

Available Badges:
{{#each availableBadges}}- {{{this}}}{{/each}}

Select the badges that best represent the lawyer's core skills and experience mentioned in their biography. Only choose from the available badges. Do not invent new ones. Return your answer in the specified JSON format.`,
});

const lawyerProfileFlow = ai.defineFlow(
  {
    name: 'lawyerProfileFlow',
    inputSchema: LawyerProfileInputSchema,
    outputSchema: LawyerProfileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

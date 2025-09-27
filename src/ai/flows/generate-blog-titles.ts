'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating SEO-optimized blog post titles and topics based on legal keywords.
 *
 * - generateBlogTitles - A function that generates blog titles based on provided keywords.
 * - GenerateBlogTitlesInput - The input type for the generateBlogTitles function.
 * - GenerateBlogTitlesOutput - The return type for the generateBlogTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogTitlesInputSchema = z.object({
  keywords: z
    .string()
    .describe('A comma-separated list of legal keywords relevant to the blog.'),
});
export type GenerateBlogTitlesInput = z.infer<typeof GenerateBlogTitlesInputSchema>;

const GenerateBlogTitlesOutputSchema = z.object({
  titles: z
    .string()
    .describe(
      'A list of SEO-optimized blog post titles generated based on the input keywords.'
    ),
});
export type GenerateBlogTitlesOutput = z.infer<typeof GenerateBlogTitlesOutputSchema>;

export async function generateBlogTitles(input: GenerateBlogTitlesInput): Promise<GenerateBlogTitlesOutput> {
  return generateBlogTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogTitlesPrompt',
  input: {schema: GenerateBlogTitlesInputSchema},
  output: {schema: GenerateBlogTitlesOutputSchema},
  prompt: `You are an expert SEO content creator for a legal blog. Generate a list of engaging and SEO-optimized blog post titles based on the following legal keywords:

Keywords: {{{keywords}}}

Format the output as a numbered list.
`,
});

const generateBlogTitlesFlow = ai.defineFlow(
  {
    name: 'generateBlogTitlesFlow',
    inputSchema: GenerateBlogTitlesInputSchema,
    outputSchema: GenerateBlogTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

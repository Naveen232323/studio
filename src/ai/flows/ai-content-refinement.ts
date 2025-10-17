'use server';

/**
 * @fileOverview An AI-powered content refinement tool.
 *
 * - refineContent - A function that refines content using AI.
 * - RefineContentInput - The input type for the refineContent function.
 * - RefineContentOutput - The return type for the refineContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineContentInputSchema = z.object({
  content: z
    .string()
    .describe("The content to be refined, such as a profile summary or project description."),
  tone: z
    .string()
    .optional()
    .default('professional')
    .describe("The desired tone of the refined content (e.g., professional, friendly, persuasive)."),
});
export type RefineContentInput = z.infer<typeof RefineContentInputSchema>;

const RefineContentOutputSchema = z.object({
  refinedContent: z.string().describe("The AI-refined version of the input content."),
});
export type RefineContentOutput = z.infer<typeof RefineContentOutputSchema>;

export async function refineContent(input: RefineContentInput): Promise<RefineContentOutput> {
  return refineContentFlow(input);
}

const refineContentPrompt = ai.definePrompt({
  name: 'refineContentPrompt',
  input: {schema: RefineContentInputSchema},
  output: {schema: RefineContentOutputSchema},
  prompt: `You are an AI assistant designed to help users refine their content to present themselves in the best possible light.

  Please refine the following content, ensuring it is well-written, engaging, and appropriate for a professional portfolio.
  Maintain a {{{tone}}} tone.

  Original Content: {{{content}}}

  Refined Content:`, 
});

const refineContentFlow = ai.defineFlow(
  {
    name: 'refineContentFlow',
    inputSchema: RefineContentInputSchema,
    outputSchema: RefineContentOutputSchema,
  },
  async input => {
    const {output} = await refineContentPrompt(input);
    return output!;
  }
);

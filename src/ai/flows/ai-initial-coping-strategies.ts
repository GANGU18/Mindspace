'use server';
/**
 * @fileOverview This file contains the AI-guided initial coping strategies flow.
 *
 * - `getCopingStrategies`: A function that takes a description of feelings and returns initial coping strategies and relevant resources.
 * - `CopingStrategiesInput`: The input type for the `getCopingStrategies` function.
 * - `CopingStrategiesOutput`: The return type for the `getCopingStrategies` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CopingStrategiesInputSchema = z.object({
  feelingsDescription: z
    .string()
    .describe(
      'A description of the students feelings and current mental state.'
    ),
});
export type CopingStrategiesInput = z.infer<typeof CopingStrategiesInputSchema>;

const CopingStrategiesOutputSchema = z.object({
  copingStrategies: z
    .string()
    .describe('A list of initial coping strategies for the student.'),
  relevantResources: z
    .string()
    .describe('A list of relevant resources for the student.'),
  referToProfessional: z
    .boolean()
    .describe(
      'Whether or not the student should be referred to a professional.'
    ),
});
export type CopingStrategiesOutput = z.infer<typeof CopingStrategiesOutputSchema>;

export async function getCopingStrategies(
  input: CopingStrategiesInput
): Promise<CopingStrategiesOutput> {
  return aiInitialCopingStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiInitialCopingStrategiesPrompt',
  input: {schema: CopingStrategiesInputSchema},
  output: {schema: CopingStrategiesOutputSchema},
  prompt: `You are an AI chatbot designed to provide initial coping strategies and resources to students who are struggling with their mental health.

  Based on the following description of the student's feelings, provide a list of initial coping strategies, a list of relevant resources, and a boolean value indicating whether or not the student should be referred to a professional.

  Feelings Description: {{{feelingsDescription}}}
  `,
});

const aiInitialCopingStrategiesFlow = ai.defineFlow(
  {
    name: 'aiInitialCopingStrategiesFlow',
    inputSchema: CopingStrategiesInputSchema,
    outputSchema: CopingStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

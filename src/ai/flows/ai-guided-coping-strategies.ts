'use server';
/**
 * @fileOverview This file contains the AI-guided coping strategies flow.
 *
 * - `getPersonalizedCopingStrategies`: A function that takes a description of feelings and returns personalized coping strategies and relevant resources.
 * - `PersonalizedCopingStrategiesInput`: The input type for the `getPersonalizedCopingStrategies` function.
 * - `PersonalizedCopingStrategiesOutput`: The return type for the `getPersonalizedCopingStrategies` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCopingStrategiesInputSchema = z.object({
  feelingsDescription: z
    .string()
    .describe(
      'A detailed description of the student\'s feelings, thoughts, and current mental state.'
    ),
  academicStressors: z
    .string()
    .optional()
    .describe(
      'Optional: Specific academic stressors the student is facing, e.g., exams, deadlines, coursework.'
    ),
  socialStressors: z
    .string()
    .optional()
    .describe(
      'Optional: Specific social stressors the student is facing, e.g., relationship issues, social isolation.'
    ),
  otherStressors: z
    .string()
    .optional()
    .describe(
      'Optional: Any other stressors the student is facing, e.g., financial problems, family issues.'
    ),
});
export type PersonalizedCopingStrategiesInput = z.infer<typeof PersonalizedCopingStrategiesInputSchema>;

const PersonalizedCopingStrategiesOutputSchema = z.object({
  copingStrategies: z
    .string()
    .describe('A list of personalized coping strategies for the student.'),
  relevantResources: z
    .string()
    .describe('A list of relevant resources tailored to the student.'),
  referToProfessional: z
    .boolean()
    .describe(
      'Whether or not the student should be referred to a professional based on their detailed description.'
    ),
});
export type PersonalizedCopingStrategiesOutput = z.infer<typeof PersonalizedCopingStrategiesOutputSchema>;

export async function getPersonalizedCopingStrategies(
  input: PersonalizedCopingStrategiesInput
): Promise<PersonalizedCopingStrategiesOutput> {
  return aiPersonalizedCopingStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPersonalizedCopingStrategiesPrompt',
  input: {schema: PersonalizedCopingStrategiesInputSchema},
  output: {schema: PersonalizedCopingStrategiesOutputSchema},
  prompt: `You are an AI chatbot designed to provide personalized coping strategies and resources to students who are struggling with their mental health.

  Based on the following detailed description of the student\'s feelings, academic stressors, social stressors and other stressors, provide a list of personalized coping strategies, a list of relevant resources, and a boolean value indicating whether or not the student should be referred to a professional.

  Feelings Description: {{{feelingsDescription}}}
  {{#if academicStressors}}
  Academic Stressors: {{{academicStressors}}}
  {{/if}}
  {{#if socialStressors}}
  Social Stressors: {{{socialStressors}}}
  {{/if}}
  {{#if otherStressors}}
  Other Stressors: {{{otherStressors}}}
  {{/if}}
  `,
});

const aiPersonalizedCopingStrategiesFlow = ai.defineFlow(
  {
    name: 'aiPersonalizedCopingStrategiesFlow',
    inputSchema: PersonalizedCopingStrategiesInputSchema,
    outputSchema: PersonalizedCopingStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

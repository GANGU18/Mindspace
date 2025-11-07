'use server';
/**
 * @fileOverview This file contains the triage support requests flow.
 *
 * - `triageSupportRequest`: A function that triages support requests and refers students to professionals when needed.
 * - `TriageSupportRequestInput`: The input type for the `triageSupportRequest` function.
 * - `TriageSupportRequestOutput`: The return type for the `triageSupportRequest` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TriageSupportRequestInputSchema = z.object({
  requestText: z
    .string()
    .describe(
      'The support request text from the student.'
    ),
});
export type TriageSupportRequestInput = z.infer<typeof TriageSupportRequestInputSchema>;

const TriageSupportRequestOutputSchema = z.object({
  copingStrategies: z
    .string()
    .describe('A list of initial coping strategies for the student, if applicable.'),
  relevantResources: z
    .string()
    .describe('A list of relevant resources for the student, if applicable.'),
  needsReferral: z
    .boolean()
    .describe(
      'Whether or not the student should be referred to a professional.'
    ),
  referralInformation: z
    .string()
    .describe('Information on how to connect with on-campus counselors or mental health helplines, if applicable.'),
});
export type TriageSupportRequestOutput = z.infer<typeof TriageSupportRequestOutputSchema>;

export async function triageSupportRequest(
  input: TriageSupportRequestInput
): Promise<TriageSupportRequestOutput> {
  return triageSupportRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'triageSupportRequestPrompt',
  input: {schema: TriageSupportRequestInputSchema},
  output: {schema: TriageSupportRequestOutputSchema},
  prompt: `You are an AI chatbot designed to triage student support requests and provide appropriate assistance.

  Based on the following student support request, provide a list of initial coping strategies and relevant resources if the student is experiencing mild distress.  If the student expresses thoughts of self-harm, hopelessness, or severe distress, or indicates they are a danger to themself or others, immediately set needsReferral to true and provide the appropriate referralInformation.  If the student is in distress, but does not need immediate help, set needsReferral to false. If the student does not appear to be in distress, provide coping strategies and resources.

  Support Request: {{{requestText}}}
  `,
});

const triageSupportRequestFlow = ai.defineFlow(
  {
    name: 'triageSupportRequestFlow',
    inputSchema: TriageSupportRequestInputSchema,
    outputSchema: TriageSupportRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

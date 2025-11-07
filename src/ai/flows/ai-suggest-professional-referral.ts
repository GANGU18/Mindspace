'use server';
/**
 * @fileOverview An AI agent that suggests professional referral based on user input.
 *
 * - suggestProfessionalReferral - A function that determines if a student needs professional help and provides referral information.
 * - SuggestProfessionalReferralInput - The input type for the suggestProfessionalReferral function.
 * - SuggestProfessionalReferralOutput - The return type for the suggestProfessionalReferral function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProfessionalReferralInputSchema = z.object({
  userInput: z.string().describe('The user input to be evaluated.'),
});
export type SuggestProfessionalReferralInput = z.infer<typeof SuggestProfessionalReferralInputSchema>;

const SuggestProfessionalReferralOutputSchema = z.object({
  needsReferral: z.boolean().describe('Whether the user needs a professional referral.'),
  referralInformation: z.string().describe('Information on how to connect with on-campus counselors or mental health helplines.'),
});
export type SuggestProfessionalReferralOutput = z.infer<typeof SuggestProfessionalReferralOutputSchema>;

export async function suggestProfessionalReferral(input: SuggestProfessionalReferralInput): Promise<SuggestProfessionalReferralOutput> {
  return suggestProfessionalReferralFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProfessionalReferralPrompt',
  input: {schema: SuggestProfessionalReferralInputSchema},
  output: {schema: SuggestProfessionalReferralOutputSchema},
  prompt: `You are an AI mental health assistant designed to assess student needs and suggest professional referrals when necessary.

  Based on the following student input:
  {{userInput}}

  Determine if the student requires a referral to on-campus counselors or mental health helplines.
  If the student expresses thoughts of self-harm, hopelessness, or severe distress, or indicates they are a danger to themself or others, immediately set needsReferral to true and provide the appropriate referralInformation.
  If the student is in distress, but does not need immediate help, set needsReferral to false.

  Structure your output like so:
  {
    needsReferral: true or false,
    referralInformation: string containing specific instructions or resources for contacting counselors or helplines
  }`,
});

const suggestProfessionalReferralFlow = ai.defineFlow(
  {
    name: 'suggestProfessionalReferralFlow',
    inputSchema: SuggestProfessionalReferralInputSchema,
    outputSchema: SuggestProfessionalReferralOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

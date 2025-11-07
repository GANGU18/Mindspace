'use server';

/**
 * @fileOverview Summarizes mental health trends from anonymized student data.
 *
 * - summarizeTrends - A function that summarizes mental health trends.
 * - SummarizeTrendsInput - The input type for the summarizeTrends function.
 * - SummarizeTrendsOutput - The return type for the summarizeTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTrendsInputSchema = z.object({
  studentData: z
    .string()
    .describe('Anonymized student mental health data in a suitable format like JSON or CSV.'),
});

export type SummarizeTrendsInput = z.infer<typeof SummarizeTrendsInputSchema>;

const SummarizeTrendsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the key mental health trends observed in the student data.'
    ),
});

export type SummarizeTrendsOutput = z.infer<typeof SummarizeTrendsOutputSchema>;

export async function summarizeTrends(input: SummarizeTrendsInput): Promise<SummarizeTrendsOutput> {
  return summarizeTrendsFlow(input);
}

const summarizeTrendsPrompt = ai.definePrompt({
  name: 'summarizeTrendsPrompt',
  input: {schema: SummarizeTrendsInputSchema},
  output: {schema: SummarizeTrendsOutputSchema},
  prompt: `You are an expert in mental health data analysis.  Summarize the key mental health trends evident in the following anonymized student data, highlighting areas where the institution should focus its support and intervention efforts.\n\nData: {{{studentData}}}`,
});

const summarizeTrendsFlow = ai.defineFlow(
  {
    name: 'summarizeTrendsFlow',
    inputSchema: SummarizeTrendsInputSchema,
    outputSchema: SummarizeTrendsOutputSchema,
  },
  async input => {
    const {output} = await summarizeTrendsPrompt(input);
    return output!;
  }
);

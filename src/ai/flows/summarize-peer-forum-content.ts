'use server';

/**
 * @fileOverview Summarizes content from the peer support forum.
 *
 * - summarizePeerForumContent - A function that summarizes the peer forum content.
 * - SummarizePeerForumContentInput - The input type for the summarizePeerForumContent function.
 * - SummarizePeerForumContentOutput - The return type for the summarizePeerForumContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePeerForumContentInputSchema = z.object({
  forumContent: z
    .string()
    .describe('The content from the peer support forum to be summarized.'),
});

export type SummarizePeerForumContentInput = z.infer<typeof SummarizePeerForumContentInputSchema>;

const SummarizePeerForumContentOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the peer forum content.'),
});

export type SummarizePeerForumContentOutput = z.infer<typeof SummarizePeerForumContentOutputSchema>;

export async function summarizePeerForumContent(
  input: SummarizePeerForumContentInput
): Promise<SummarizePeerForumContentOutput> {
  return summarizePeerForumContentFlow(input);
}

const summarizePeerForumContentPrompt = ai.definePrompt({
  name: 'summarizePeerForumContentPrompt',
  input: {schema: SummarizePeerForumContentInputSchema},
  output: {schema: SummarizePeerForumContentOutputSchema},
  prompt: `You are an expert at summarizing discussions and extracting key issues.  Summarize the following peer support forum content, highlighting the main topics discussed and the general sentiment expressed by the students.\n\nForum Content: {{{forumContent}}}`,
});

const summarizePeerForumContentFlow = ai.defineFlow(
  {
    name: 'summarizePeerForumContentFlow',
    inputSchema: SummarizePeerForumContentInputSchema,
    outputSchema: SummarizePeerForumContentOutputSchema,
  },
  async input => {
    const {output} = await summarizePeerForumContentPrompt(input);
    return output!;
  }
);

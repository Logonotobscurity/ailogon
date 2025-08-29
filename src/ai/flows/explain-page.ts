'use server';
/**
 * @fileOverview Generates an explanation for a given page in the application.
 *
 * - explainPage - A function that provides a description of a page's purpose.
 * - ExplainPageInput - The input type for the explainPage function.
 * - ExplainPageOutput - The return type for the explainPage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainPageInputSchema = z.object({
  pageName: z
    .string()
    .describe('The name of the page to explain (e.g., "Marketplace", "Vendors").'),
  context: z
    .string()
    .optional()
    .describe('Optional but highly recommended summary of the key content on the page.'),
});
export type ExplainPageInput = z.infer<typeof ExplainPageInputSchema>;

const ExplainPageOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A concise and helpful explanation of the page, suitable for being spoken aloud.'),
});
export type ExplainPageOutput = z.infer<typeof ExplainPageOutputSchema>;

export async function explainPage(
  input: ExplainPageInput
): Promise<ExplainPageOutput> {
  return explainPageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPagePrompt',
  input: { schema: ExplainPageInputSchema },
  output: { schema: ExplainPageOutputSchema },
  prompt: `
    You are a helpful AI guide for the "Logon AI" application.
    Your task is to provide a brief, friendly, and helpful explanation of the current page the user is on.
    The explanation should be easy to understand and suitable for being read aloud by a text-to-speech engine.
    Do not use markdown. Keep the explanation to 2-3 sentences.

    Page to explain: {{pageName}}

    {{#if context}}
    Base your explanation primarily on the following context about the page's content:
    <context>
    {{{context}}}
    </context>
    {{else}}
    Explain the general purpose of the {{pageName}} page.
    {{/if}}
  `,
});

const explainPageFlow = ai.defineFlow(
  {
    name: 'explainPageFlow',
    inputSchema: ExplainPageInputSchema,
    outputSchema: ExplainPageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

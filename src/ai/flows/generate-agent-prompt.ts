'use server';
/**
 * @fileOverview Generates a system prompt for an AI agent based on specified characteristics.
 *
 * - generateAgentPrompt - A function that generates a prompt for an AI agent.
 * - GenerateAgentPromptInput - The input type for the generateAgentPrompt function.
 * - GenerateAgentPromptOutput - The return type for the generateAgentPrompt function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateAgentPromptInputSchema = z.object({
  name: z.string().optional().describe('The name of the agent.'),
  intro: z.string().optional().describe('A brief introduction for the agent.'),
  personality: z
    .string()
    .optional()
    .describe(
      'The desired personality of the agent (e.g., Friendly, Professional).'
    ),
  responseStyle: z
    .string()
    .optional()
    .describe('The desired response style (e.g., Concise, Detailed).'),
  basePrompt: z
    .string()
    .describe('The base system prompt to build upon.'),
});
export type GenerateAgentPromptInput = z.infer<
  typeof GenerateAgentPromptInputSchema
>;

const GenerateAgentPromptOutputSchema = z.object({
  prompt: z
    .string()
    .describe('The final generated system prompt for the agent.'),
});
export type GenerateAgentPromptOutput = z.infer<
  typeof GenerateAgentPromptOutputSchema
>;

export async function generateAgentPrompt(
  input: GenerateAgentPromptInput
): Promise<GenerateAgentPromptOutput> {
  return generateAgentPromptFlow(input);
}

const generationPrompt = ai.definePrompt({
  name: 'generateAgentPrompt',
  input: { schema: GenerateAgentPromptInputSchema },
  output: { schema: GenerateAgentPromptOutputSchema },
  prompt: `
    You are a prompt engineer creating a system prompt for an AI assistant.
    Based on the following characteristics, generate a comprehensive system prompt.

    Agent Name: {{name}}
    Introduction: {{intro}}
    Personality: {{personality}}
    Response Style: {{responseStyle}}
    Base Instructions: {{{basePrompt}}}

    Combine these elements into a single, effective system prompt that will guide the AI assistant's behavior.
    The final output should be only the generated prompt string.
  `,
});

const generateAgentPromptFlow = ai.defineFlow(
  {
    name: 'generateAgentPromptFlow',
    inputSchema: GenerateAgentPromptInputSchema,
    outputSchema: GenerateAgentPromptOutputSchema,
  },
  async (input) => {
    const { output } = await generationPrompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI agent that analyzes the content of a screen share and provides a structured, intelligent analysis.
 *
 * - analyzeScreen - A function that handles the screen analysis process.
 * - AnalyzeScreenInput - The input type for the analyzeScreen function.
 * - AnalyzeScreenOutput - The return type for the analyzeScreen function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeScreenInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the screen share, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeScreenInput = z.infer<typeof AnalyzeScreenInputSchema>;

const AnalyzeScreenOutputSchema = z.object({
  title: z.string().describe("A short, descriptive title for the content on the screen (5 words or less)."),
  summary: z.string().describe('A concise, one-sentence summary of the primary content and purpose of the screen.'),
  mainEntities: z.array(z.string()).optional().describe("A list of the key people, products, or topics mentioned."),
  uiElements: z.array(z.string()).optional().describe("A list of identifiable UI elements (e.g., 'Login Button', 'Search Bar', 'User Profile Image')."),
  keyInformation: z.record(z.any()).optional().describe("A structured object of key-value pairs of important information extracted (e.g., {'Order Number': '12345', 'Date': '2024-07-31'})."),
  suggestedActions: z.array(z.string()).optional().describe("A list of 2-3 potential actions the user might want to take based on the screen content (e.g., 'Click the submit button', 'Fill out the contact form')."),
  ocrText: z.string().optional().describe('A transcript of all text found in the image.'),
});
export type AnalyzeScreenOutput = z.infer<typeof AnalyzeScreenOutputSchema>;

export async function analyzeScreen(input: AnalyzeScreenInput): Promise<AnalyzeScreenOutput> {
  return analyzeScreenFlow(input);
}

const analyzeScreenPrompt = ai.definePrompt({
  name: 'analyzeScreenPrompt',
  input: {schema: AnalyzeScreenInputSchema},
  output: {schema: AnalyzeScreenOutputSchema},
  prompt: `You are an expert UI/UX analyst. Your task is to analyze the provided screenshot and extract structured information.
  Based on the image, provide a comprehensive analysis by identifying the key components, purpose, and potential user actions.

  Photo: {{media url=photoDataUri}}

  Carefully examine the image and populate all the fields in the output schema, including title, summary, main entities, UI elements, key information, suggested actions, and any text found via OCR.
  Be as detailed and accurate as possible.
  `,
});

const analyzeScreenFlow = ai.defineFlow(
  {
    name: 'analyzeScreenFlow',
    inputSchema: AnalyzeScreenInputSchema,
    outputSchema: AnalyzeScreenOutputSchema,
  },
  async input => {
    const {output} = await analyzeScreenPrompt(input);
    return output!;
  }
);

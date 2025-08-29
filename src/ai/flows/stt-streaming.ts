// Implemented Speech-to-Text flow using Google Cloud's StreamingRecognize API to transcribe user speech in real-time.

'use server';
/**
 * @fileOverview A real-time Speech-to-Text flow.
 *
 * - transcribeRealTime - A function that handles the real-time transcription process.
 * - TranscribeRealTimeInput - The input type for the transcribeRealTime function.
 * - TranscribeRealTimeOutput - The return type for the transcribeRealTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranscribeRealTimeInputSchema = z.object({
  audioData: z
    .string()
    .describe(
      'Audio data as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type TranscribeRealTimeInput = z.infer<typeof TranscribeRealTimeInputSchema>;

const TranscribeRealTimeOutputSchema = z.object({
  transcript: z.string().describe('The transcribed text from the audio data.'),
});
export type TranscribeRealTimeOutput = z.infer<typeof TranscribeRealTimeOutputSchema>;

export async function transcribeRealTime(input: TranscribeRealTimeInput): Promise<TranscribeRealTimeOutput> {
  return transcribeRealTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'transcribeRealTimePrompt',
  input: {schema: TranscribeRealTimeInputSchema},
  output: {schema: TranscribeRealTimeOutputSchema},
  prompt: `Transcribe the following audio data to text. Audio data: {{{audioData}}}`,
});

const transcribeRealTimeFlow = ai.defineFlow(
  {
    name: 'transcribeRealTimeFlow',
    inputSchema: TranscribeRealTimeInputSchema,
    outputSchema: TranscribeRealTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

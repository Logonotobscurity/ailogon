
'use server';

/**
 * @fileOverview A Text-to-Speech (TTS) flow using Google's generative models.
 *
 * - textToSpeech - Converts text into spoken audio data.
 * - TextToSpeechInput - The input type for the textToSpeech function.
 * - TextToSpeechOutput - The return type for the textToSpeech function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

const TextToSpeechInputSchema = z.object({
 text: z.string().optional().describe('The text to be converted to speech (for single speaker).'),
  speakers: z.array(z.object({
    label: z.string().describe('The speaker label.'),
    text: z.string().describe('The text for this speaker.'),
    voiceName: z.string().optional().describe(
      'Optional: The name of the voice to use for this speaker. Available options include: \'Algenib\', \'Achernar\', \'Ankaa\', etc. Defaults to \'Algenib\' if not provided.'
 ),
  })).optional().describe('Optional: An array of speaker objects for multi-speaker audio.'),
  voiceName: z.string().optional().describe(
    'Optional: The name of the voice to use. Available options include: \'Algenib\', \'Achernar\', \'Ankaa\', etc. Defaults to \'Algenib\' if not provided.'
  ),
  speakingRate: z.number().optional().describe('Optional: The speaking rate (0.25 to 4.0, default 1.0).'),
  pitch: z.number().optional().describe('Optional: The pitch (-20.0 to 20.0, default 0.0).'),
  volumeGainDb: z.number().optional().describe('Optional: The volume gain in dB (-96.0 to 16.0, default 0.0).'),
}).refine(data => data.text || data.speakers, {
  message: "Either 'text' or 'speakers' must be provided.",
}).refine(data => !(data.text && data.speakers), {
  message: "Cannot provide both 'text' and 'speakers'.",
});



export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

const TextToSpeechOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      'The generated audio as a data URI. Expected format: data:audio/wav;base64,<encoded_data>.'
    )
    .nullable(),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;

export async function textToSpeech(input: TextToSpeechInput): Promise<TextToSpeechOutput> {
  return textToSpeechFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => {
      bufs.push(d);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const textToSpeechFlow = ai.defineFlow(
  {
    name: 'textToSpeechFlow',
    inputSchema: TextToSpeechInputSchema,
    outputSchema: TextToSpeechOutputSchema,
  },
  async (input) => {
    const { text, speakers, voiceName, speakingRate, pitch, volumeGainDb } = input;

    let promptText: string;
    let speechConfig: any; // Using any for now to handle the different structures

    if (speakers) {
      promptText = speakers.map(s => `${s.label}: "${s.text}"`).join('\n');
      speechConfig = {
        responseModalities: ['AUDIO'],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: speakers.map(s => ({
              speaker: s.label,
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: s.voiceName || 'Algenib' },
                 ...(speakingRate !== undefined && { speakingRate }),
                 ...(pitch !== undefined && { pitch }),
                 ...(volumeGainDb !== undefined && { volumeGainDb }),
              },
            })),
          },
        },
      };
    } else {
      promptText = text as string; // text is guaranteed to exist due to refine
      speechConfig = {
         responseModalities: ['AUDIO'],
      };
    }
    
    try {
        const { media } = await ai.generate({
          model: googleAI.model('gemini-2.5-flash-preview-tts'),
          config: speechConfig,
          prompt: promptText,
        });
        
        if (!media) {
            console.warn('TTS model returned no media data.');
            return { audioDataUri: null };
        }

        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        
        const wavBase64 = await toWav(audioBuffer);

        return {
          audioDataUri: 'data:audio/wav;base64,' + wavBase64,
        };
    } catch (e: any) {
        // Check for rate limit error (429) specifically.
        const isRateLimitError = e.cause?.status === 429 || e.cause?.cause?.status === 429;
        if (isRateLimitError) {
            console.warn('TTS rate limit exceeded. Skipping audio generation.');
            return { audioDataUri: null };
        }
        // For other errors, re-throw them.
        console.error("An unexpected TTS error occurred:", e);
        throw e;
    }
  }
);

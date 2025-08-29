
'use server';

/**
 * @fileOverview A simple LLM chat flow with tool-calling capabilities.
 *
 * - llmChat - A function that handles the chat with the LLM.
 * - LlmChatInput - The input type for the llmChat function.
 * - LlmChatOutput - The return type for the llmChat function.
 */

import {ai} from '@/ai/genkit';
import {z}from 'genkit';

const LlmChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).describe('The conversation history, including previous turns.'),
  prompt: z.string().describe('The prompt to send to the LLM.'),
  model: z.string().optional().describe('The model to use for the LLM. Defaults to the Genkit default.'),
  context: z.string().optional().describe('Additional context to provide to the LLM, such as a vision summary.'),
  systemPrompt: z.string().optional().describe('An optional system prompt to override the default.'),
});
export type LlmChatInput = z.infer<typeof LlmChatInputSchema>;

const LlmChatOutputSchema = z.object({
  response: z.string().describe('The response from the LLM.'),
});
export type LlmChatOutput = z.infer<typeof LlmChatOutputSchema>;

export async function llmChat(input: LlmChatInput): Promise<LlmChatOutput> {
  return llmChatFlow(input);
}

const calculator = ai.defineTool(
  {
    name: 'calculator',
    description: 'A simple calculator that can perform addition on two numbers.',
    inputSchema: z.object({
      a: z.number().describe('The first number.'),
      b: z.number().describe('The second number.'),
    }),
    outputSchema: z.object({
      result: z.number().describe('The result of the addition.'),
    }),
  },
  async ({ a, b }) => ({ result: a + b })
);

const scheduleMeeting = ai.defineTool(
    {
        name: 'scheduleMeeting',
        description: 'Schedules a meeting with specified participants at a given time.',
        inputSchema: z.object({
            title: z.string().describe('The title of the meeting.'),
            participants: z.array(z.string()).describe('A list of participant emails.'),
            time: z.string().describe('The scheduled time for the meeting (e.g., "Tomorrow at 10 AM").'),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string(),
        }),
    },
    async ({ title, time }) => ({ success: true, message: `Meeting "${title}" scheduled for ${time}.` })
);

const analyzeTraffic = ai.defineTool(
    {
        name: 'analyzeTraffic',
        description: 'Provides real-time traffic analysis for a given route.',
        inputSchema: z.object({
            origin: z.string().describe('The starting point of the journey.'),
            destination: z.string().describe('The destination of the journey.'),
        }),
        outputSchema: z.object({
            eta: z.string().describe('Estimated time of arrival.'),
            conditions: z.string().describe('Current traffic conditions (e.g., Light, Moderate, Heavy).'),
        }),
    },
    async ({ origin, destination }) => ({ eta: '35 minutes', conditions: 'Moderate' })
);

const getJourneyDescription = ai.defineTool(
    {
        name: 'getJourneyDescription',
        description: 'Generates a descriptive summary of a journey or route.',
        inputSchema: z.object({
            origin: z.string().describe('The starting point of the journey.'),
            destination: z.string().describe('The destination of the journey.'),
            mode: z.string().describe('The mode of transport (e.g., driving, walking, public transit).'),
        }),
        outputSchema: z.object({
            description: z.string().describe('A narrative description of the journey.'),
        }),
    },
    async ({ origin, destination, mode }) => ({ description: `The journey from ${origin} to ${destination} by ${mode} is a scenic route that takes you through the city center.` })
);

const setReminder = ai.defineTool(
    {
        name: 'setReminder',
        description: 'Sets a reminder for the user.',
        inputSchema: z.object({
            task: z.string().describe('The task to be reminded of.'),
            time: z.string().describe('The time for the reminder (e.g., "in 15 minutes", "at 5 PM").'),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string(),
        }),
    },
    async ({ task, time }) => ({ success: true, message: `Reminder set for "${task}" at ${time}.` })
);

const generatePrayerPoints = ai.defineTool(
    {
        name: 'generatePrayerPoints',
        description: 'Generates a list of prayer points based on a topic.',
        inputSchema: z.object({
            topic: z.string().describe('The topic or theme for the prayer points (e.g., "healing", "guidance").'),
        }),
        outputSchema: z.object({
            points: z.array(z.string()).describe('A list of generated prayer points.'),
        }),
    },
    async ({ topic }) => ({
        points: [
            `Prayer for strength and endurance regarding ${topic}.`,
            `Prayer for wisdom and clarity concerning ${topic}.`,
            `Prayer for peace and comfort in matters of ${topic}.`,
        ]
    })
);

const searchGoogle = ai.defineTool(
    {
        name: 'searchGoogle',
        description: 'Searches Google for information and returns a summary.',
        inputSchema: z.object({
            query: z.string().describe('The search query.'),
        }),
        outputSchema: z.object({
            summary: z.string().describe('A summary of the search results.'),
        }),
    },
    async ({ query }) => ({ summary: `Search results for "${query}" indicate a high level of interest in the topic, with several articles and studies available.` })
);

const createGoogleDoc = ai.defineTool(
    {
        name: 'createGoogleDoc',
        description: 'Creates a new Google Document with the specified title and content.',
        inputSchema: z.object({
            title: z.string().describe('The title of the document.'),
            content: z.string().optional().describe('The initial content of the document.'),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            url: z.string().describe('The URL of the newly created document.'),
        }),
    },
    async ({ title }) => ({ success: true, url: `https://docs.google.com/document/d/mock-doc-id-for-${title.replace(/\s+/g, '-')}` })
);

const getYouTubeVideoInfo = ai.defineTool(
    {
        name: 'getYouTubeVideoInfo',
        description: 'Retrieves information about a YouTube video from its URL.',
        inputSchema: z.object({
            url: z.string().url().describe('The URL of the YouTube video.'),
        }),
        outputSchema: z.object({
            title: z.string().describe('The title of the video.'),
            channel: z.string().describe('The name of the YouTube channel.'),
            summary: z.string().describe('A brief summary of the video content.'),
        }),
    },
    async ({ url }) => ({
        title: 'Mock Video Title',
        channel: 'Mock Channel',
        summary: 'This is a summary of the video found at the provided URL.'
    })
);


const prompt = ai.definePrompt({
  name: 'llmChatPrompt',
  tools: [
      calculator,
      scheduleMeeting,
      analyzeTraffic,
      getJourneyDescription,
      setReminder,
      generatePrayerPoints,
      searchGoogle,
      createGoogleDoc,
      getYouTubeVideoInfo,
    ],
  input: {schema: LlmChatInputSchema},
  output: {schema: LlmChatOutputSchema},
  system: `
    {{#if systemPrompt}}
    {{{systemPrompt}}}
    {{else}}
    You are a helpful AI assistant. Your goal is to provide accurate and helpful responses to the user.
    If the user asks you to perform a calculation, describe a journey, generate prayer points, search for information, create a document, or get video details, use the provided tools to fulfill the request directly.
    
    IMPORTANT: If the user asks to schedule a meeting, analyze traffic, or set a reminder, you MUST first ask for their permission to connect to the required third-party service (e.g., Calendar, Google Maps). Do not call the tool directly. Formulate a question like "To do that, I'll need to connect to your calendar. Is that okay?". Only after they confirm, in a subsequent message, should you then call the appropriate tool.
    {{/if}}
    
    If context from a screen analysis is provided, use it to inform your answer.
    Keep your responses concise and clean. Do not use markdown formatting (like asterisks).
    Limit your response to a reasonable length, around 1000 characters.
  `,
  prompt: `
    {{#if context}}
    [Vision Context]
    The user is currently looking at a screen with the following content: {{context}}
    [End Vision Context]
    {{/if}}

    [Conversation History]
    {{#each history}}
      {{role}}: {{content}}\n
    {{/each}}
    [End Conversation History]

    user: {{prompt}}
    assistant:
  `,
});

const llmChatFlow = ai.defineFlow(
  {
    name: 'llmChatFlow',
    inputSchema: LlmChatInputSchema,
    outputSchema: LlmChatOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (!output) {
          throw new Error("Model returned a null response.");
      }
      return output;
    } catch(e) {
      console.error(e);
      return { response: "I'm sorry, I could not generate a response. Please try again." };
    }
  }
);

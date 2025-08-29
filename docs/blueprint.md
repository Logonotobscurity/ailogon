# **App Name**: Logon AI

## Core Features:

- Real-time STT: Real-time Speech-to-Text: Convert the user's voice into text using Google Cloud's StreamingRecognize API. Provides interim results via WebSocket for immediate display of the transcript.
- LLM Chat: LLM Integration: Process user input (both voice and text) via a provider-abstracted LLM, like Gemini or DeepSeek. Choose the language model from a selector in the application, which then handles logic via API calls.
- Vision Analysis: Vision Analysis: During screen sharing, use Gemini Vision to analyze captured frames and provide a summary. Push this summary as an assistant message into the chat to inject contextual awareness of what the user is seeing. Use of Gemini will be controlled by a tool that considers when it is most relevant.
- Audio Visualizers: Dual Real-time Visualizers: Provide both an Agent and User voice visualizer.  Tap the audio stream to drive animating elements.
- Screen Share: Screen Sharing: Allow the user to share their screen; display the shared content, including a dynamic overlay that signals when Gemini is active.
- Model Selection: Model Selection: Let the user switch between multiple LLM options via a UI dropdown. Use of language model will then be invoked in API calls.
- Shortcuts: Keyboard Shortcuts: Provide universal keyboard shortcuts, such as CTRL+M to mute, to make access easy.

## Style Guidelines:

- Primary color: Deep indigo (#4F3A93) to convey intellect and trustworthiness.
- Background color: Light gray (#F0F2F5) for a clean and neutral backdrop.
- Accent color: Soft lavender (#D8CEE6) to subtly draw the user's eye toward critical elements.
- Body text: 'Inter', sans-serif; suitable for both headlines and body text due to its neutrality and legibility.
- Minimalist icons with a consistent stroke weight and rounded corners for a modern look.
- Grid-based layout for a clean and organized presentation.  Adapt Tailwind breakpoints to precisely match the prototype.
- Subtle transitions and animations to create a fluid user experience.
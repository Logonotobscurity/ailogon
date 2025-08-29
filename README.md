
# Logon AI - Realtime Conversational Agent

Logon AI is a sophisticated, multimodal conversational AI application built with Next.js and powered by Google's Generative AI. It offers a rich, real-time interactive experience, enabling users to converse with an AI agent through voice or text, share their screen for vision analysis, and receive spoken responses.

![Logon AI Screenshot](https://storage.googleapis.com/stedi-assets/logon-ai-screenshot.png)

## ✨ Core Features & Interactions

The application is built around a central conversational interface, with several interconnected systems working together to create a seamless user experience.

- **Real-time Speech-to-Text (STT)**: The `useStt` hook leverages the browser's `SpeechRecognition` API to capture the user's voice. As the user speaks, interim transcription results are fed into the UI for immediate feedback. When the user pauses, the final transcript is sent to the central state management (`useStore`) which then triggers the chat flow.

- **LLM Chat Integration**: The `llmChat` Genkit flow is the core of the AI's reasoning. It receives the user's prompt, along with conversation history and any available context from vision analysis. It uses a system prompt (customizable via the Settings dialog) to define the agent's personality and instructions. The flow can also call upon a variety of tools (e.g., `searchGoogle`, `createGoogleDoc`) to perform actions.

- **Vision Analysis**: When the user shares their screen or webcam, the `ScreenShareView` component captures frames at a regular interval. These frames are sent as data URIs to the `analyzeScreen` Genkit flow. This flow returns a structured analysis of the on-screen content, which is then summarized and stored as `lastVisionSummary` in the state. This summary is injected as context into the next `llmChat` call, making the agent "aware" of what the user is looking at.

- **Text-to-Speech (TTS)**: When the LLM generates a response, the `speak` function in `useStore` sends the text to the `textToSpeech` Genkit flow. This flow uses a generative model to convert the text into audio data, which is returned as a data URI and played back in the browser, creating a natural conversational response.

- **Interactive UI Components**:
    - **Controls Panel**: Allows the user to toggle STT, camera, and screen sharing. It also features a dropdown to select the `LlmModel` for the chat.
    - **Chat Panel**: Displays the conversation history. It supports message editing, regeneration, and deletion, all managed through the `useStore` hook. For new conversations, it presents suggestion cards to guide the user.
    - **Audio Visualizers**: Provides real-time visual feedback for both the user's microphone input (via an `AnalyserNode`) and the agent's spoken response.
    - **Page Explainer**: A global feature that uses an AI flow (`explainPage`) to provide an audible summary of the current page's content and purpose, enhancing accessibility and user guidance.

- **State Management with Zustand (`useStore`)**: A centralized store acts as the single source of truth for the application's state, including messages, AI model selection, media streams, and UI state. This simplifies state sharing between disconnected components.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **AI/ML**: [Genkit](https://firebase.google.com/docs/genkit) (with Google AI / Gemini)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Deployment**: [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

## 📂 Repository Structure

The project follows a standard Next.js application structure with a clear separation of concerns.

```
.
├── .github/workflows/      # CI/CD pipeline for automated deployments to an external repo.
├── src/
│   ├── app/                # Next.js routes and page components. Each sub-folder represents a route.
│   │   ├── (main)/         # Main application routes.
│   │   ├── marketplace/    # The page for discovering pre-built agents.
│   │   ├── vendors/        # The page for partnership information.
│   │   └── connect/        # The page for community and support links.
│   ├── components/         # Reusable React components.
│   │   ├── logon/          # High-level, application-specific components (e.g., ChatPanel, ControlsPanel).
│   │   └── ui/             # ShadCN UI components (e.g., Button, Card).
│   ├── ai/                 # All Genkit-related code.
│   │   └── flows/          # Genkit flows that define the core AI logic (analyzers).
│   ├── hooks/              # Custom React hooks for shared logic (e.g., useStore, useStt, useKeyboardShortcuts).
│   ├── lib/                # Shared utilities, type definitions, and constants.
│   └── data/               # Static JSON data for pages like the Marketplace and Vendors.
├── apphosting.yaml         # Firebase App Hosting configuration.
├── next.config.ts          # Next.js configuration.
├── package.json            # Project dependencies and scripts.
└── tailwind.config.ts      # Tailwind CSS configuration.
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Logonotobscurity/ailogon.git
    cd ailogon
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_google_ai_api_key
    ```

### Running the Development Server

You can run the application locally using the following command. This will start the Next.js development server, typically on `http://localhost:9002`.

```bash
npm run dev
```

To test the Genkit flows independently, you can use the Genkit developer UI:

```bash
npm run genkit:dev
```
This will start the Genkit development server, usually on `http://localhost:4000`.

### Building for Production

To create a production-ready build, run:

```bash
npm run build
```

## ☁️ Deployment

This project is configured for automated deployments to the `Logonotobscurity/ailogon` repository using GitHub Actions.

1.  **GitHub Secrets**:
    -   Create a Personal Access Token (PAT) with `repo` scope on the account that owns the destination repository (`Logonotobscurity`).
    -   Add that PAT as a secret to *this* repository with the name `EXTERNAL_REPO_PAT`.
2.  **Push to `main`**: Every push to the `main` branch will automatically trigger the CI/CD workflow defined in `.github/workflows/deploy.yml`, which builds and deploys the application.

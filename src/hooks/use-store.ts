
"use client";
import { create } from "zustand";
import { llmChat } from "@/ai/flows/llm-chat";
import { analyzeScreen } from "@/ai/flows/vision-analysis";
import { textToSpeech } from "@/ai/flows/tts-flow";
import { generateAgentPrompt, type GenerateAgentPromptInput } from "@/ai/flows/generate-agent-prompt";
import { explainPage } from "@/ai/flows/explain-page";
import type { Message, LlmModel, ScreenShareStatus, VideoSource } from "@/lib/types";
import { toast } from "./use-toast";


export interface AgentConfig extends GenerateAgentPromptInput {}

export interface AppState {
  // State
  messages: Message[];
  llmModel: LlmModel;
  isSttActive: boolean;
  sttTranscript: string;
  isSpeaking: boolean;
  isThinking: boolean;
  videoSource: VideoSource;
  mediaStream: MediaStream | null;
  screenShareStatus: ScreenShareStatus;
  isMobileControlsOpen: boolean;
  lastVisionSummary: string | null;
  editingMessageId: string | null;
  agentConfig: AgentConfig;
  systemPrompt: string;
  pageContext: string;
  isPageExplainerOpen: boolean;
  isPageExplainerLoading: boolean;
  pageExplanation: string | null;


  // Actions
  setLlmModel: (model: LlmModel) => void;
  toggleStt: () => void;
  setSttTranscript: (transcript: string, isFinal: boolean) => void;
  startThinking: () => void;
  addUserMessage: (content: string) => Promise<void>;
  addSystemMessage: (content: string, isError?: boolean) => void;
  toggleVideoSource: (source: VideoSource) => Promise<void>;
  stopMediaStream: () => void;
  setMediaStream: (stream: MediaStream | null, source: VideoSource) => void;
  analyzeScreenFrame: (dataUri: string) => Promise<void>;
  toggleMobileControls: (isOpen?: boolean) => void;
  speak: (text: string) => Promise<void>;
  regenerateMessage: (messageId: string) => Promise<void>;
  deleteMessage: (messageId: string) => void;
  setEditingMessageId: (id: string | null) => void;
  updateMessageContent: (id: string, newContent: string) => void;
  setAgentConfig: (config: AgentConfig) => void;
  updateAndApplyAgentConfig: (config: AgentConfig) => Promise<void>;
  addAssistantMessage: (content: string) => void;
  setPageContext: (pageName: string) => void;
  togglePageExplainer: (isOpen?: boolean) => void;
  explainPage: (context?: string) => Promise<void>;
}

const createMessage = (
  role: "user" | "assistant" | "system",
  content: string
): Message => ({
  id: Date.now().toString() + Math.random(),
  role,
  content,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
});

const MAX_HISTORY = 10;
const welcomeMessage = `Welcome to Logon AI. Select a model and press the microphone to begin. You can also type messages.`;
const basePrompt = `You are a helpful AI assistant.
If the user asks you to perform a calculation, describe a journey, generate prayer points, search for information, create a document, or get video details, use the provided tools to fulfill the request directly.
IMPORTANT: If the user asks to schedule a meeting, analyze traffic, or set a reminder, you MUST first ask for their permission to connect to the required third-party service (e.g., Calendar, Google Maps). Do not call the tool directly. Formulate a question like "To do that, I'll need to connect to your calendar. Is that okay?". Only after they confirm, in a subsequent message, should you then call the appropriate tool.
Keep your responses concise and clean. Do not use markdown formatting (like asterisks).
Limit your response to a reasonable length, around 1000 characters.`;

// Removes markdown-like characters and trims whitespace
const sanitizeResponse = (text: string) => {
    return text.replace(/[*_~`]/g, '').trim();
}

export const useStore = create<AppState>((set, get) => ({
  // Initial State
  messages: [
    createMessage("assistant", welcomeMessage),
  ],
  llmModel: "gemini-1.5-flash",
  isSttActive: false,
  sttTranscript: "",
  isSpeaking: false,
  isThinking: false,
  videoSource: 'none',
  mediaStream: null,
  screenShareStatus: "idle",
  isMobileControlsOpen: false,
  lastVisionSummary: null,
  editingMessageId: null,
  agentConfig: {
    name: 'Logon AI',
    intro: 'I am a helpful assistant.',
    personality: 'Friendly',
    responseStyle: 'Concise',
    basePrompt: basePrompt,
  },
  systemPrompt: basePrompt,
  pageContext: 'Home',
  isPageExplainerOpen: false,
  isPageExplainerLoading: false,
  pageExplanation: null,


  // Actions
  setPageContext: (pageName: string) => set({ pageContext: pageName }),
  togglePageExplainer: (isOpen) => set(state => ({ 
    isPageExplainerOpen: isOpen ?? !state.isPageExplainerOpen,
    pageExplanation: null, // Reset explanation when opening/closing
  })),
  explainPage: async (context?: string) => {
    const pageName = get().pageContext;
    if (!pageName || get().isPageExplainerLoading) return;

    set({ isPageExplainerLoading: true, pageExplanation: null });
    try {
      const { explanation } = await explainPage({ pageName, context });
      const sanitizedExplanation = sanitizeResponse(explanation);
      set({ pageExplanation: sanitizedExplanation });
      await get().speak(sanitizedExplanation);
    } catch (error) {
      console.error("Page explanation error:", error);
      const errorMessage = "Sorry, I couldn't generate an explanation for this page.";
      set({ pageExplanation: errorMessage });
      get().addSystemMessage(errorMessage, true);
    } finally {
      set({ isPageExplainerLoading: false });
    }
  },
  setAgentConfig: (config) => set(state => ({ agentConfig: { ...state.agentConfig, ...config }})),
  updateAndApplyAgentConfig: async (config) => {
    try {
        set({ isThinking: true });
        const newConfig = { ...get().agentConfig, ...config };
        const { prompt } = await generateAgentPrompt(newConfig);

        set({ systemPrompt: prompt, agentConfig: newConfig });
        
        toast({
            title: 'Agent Updated',
            description: 'The agent\'s personality has been updated successfully.',
        });
        
        if (newConfig.intro) {
          const intro = sanitizeResponse(newConfig.intro);
          get().addAssistantMessage(intro);
          await get().speak(intro);
        }

    } catch (error) {
        console.error("Failed to generate new agent prompt:", error);
        get().addSystemMessage("Failed to update agent personality.", true);
    } finally {
        set({ isThinking: false });
    }
  },
  addAssistantMessage: (content) => {
    const sanitizedContent = sanitizeResponse(content);
    const assistantMessage = createMessage("assistant", sanitizedContent);
    set((state) => ({ 
      messages: [...state.messages, assistantMessage],
    }));
  },
  setLlmModel: (model) => set({ llmModel: model }),
  toggleStt: () => set((state) => ({ isSttActive: !state.isSttActive, sttTranscript: "" })),
  setSttTranscript: (transcript, isFinal) => {
    if (get().isSpeaking) return; 

    set({ sttTranscript: transcript });
    if (isFinal && transcript.trim()) {
      get().addUserMessage(transcript.trim());
      set({ sttTranscript: "" });
    }
  },
  startThinking: () => set({ isThinking: true }),
  addUserMessage: async (content) => {
    if(get().isThinking) return;

    const userMessage = createMessage("user", content);
    set((state) => ({ messages: [...state.messages, userMessage], isThinking: true }));

    try {
      const history = get().messages
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .slice(-MAX_HISTORY) 
        .map(({ role, content }) => ({ role: role as 'user' | 'assistant', content }));
      
      const lastVisionSummary = get().lastVisionSummary;

      const { response } = await llmChat({
        prompt: content,
        history,
        model: get().llmModel,
        context: lastVisionSummary || undefined,
        systemPrompt: get().systemPrompt,
      });

      if (lastVisionSummary) {
        set({ lastVisionSummary: null }); 
      }
      
      const sanitizedResponse = sanitizeResponse(response);
      get().addAssistantMessage(sanitizedResponse);
      await get().speak(sanitizedResponse);

    } catch (error) {
      console.error("LLM Chat Error:", error);
      get().addSystemMessage("Sorry, I encountered an error.", true);
    } finally {
        set({isThinking: false});
    }
  },
  addSystemMessage: (content, isError = false) => {
    if (isError) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: content,
        });
    }
  },
  toggleVideoSource: async (source: VideoSource) => {
    const currentSource = get().videoSource;
    if (currentSource === source) {
      get().stopMediaStream();
      return;
    } 
    
    get().stopMediaStream(); 
    
    try {
      let stream: MediaStream;
      if (source === 'screen') {
          stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      } else if (source === 'webcam') {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      } else {
          return;
      }
      get().setMediaStream(stream, source);
    } catch (err) {
      console.error(`${source} Error:`, err);
      const isPermissionsError = err instanceof Error && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
      if (isPermissionsError) {
          get().addSystemMessage(`Could not start ${source}. Permission denied.`, true);
      } else {
        get().addSystemMessage(`Could not start ${source} sharing.`, true);
      }
      set({ videoSource: 'none', screenShareStatus: 'idle'});
    }
  },
  setMediaStream: (stream, source) => {
      if (!stream) {
          get().stopMediaStream();
          return;
      }
      stream.getVideoTracks()[0].onended = () => {
        get().stopMediaStream();
      };
      set({ videoSource: source, mediaStream: stream, screenShareStatus: 'capturing' });
  },
  stopMediaStream: () => {
    const currentSource = get().videoSource;
    if (currentSource === 'none' && !get().mediaStream) return;

    get().mediaStream?.getTracks().forEach((track) => track.stop());
    set({ videoSource: 'none', mediaStream: null, screenShareStatus: 'idle' });
  },
  analyzeScreenFrame: async (dataUri) => {
    if (get().screenShareStatus === 'analyzing') return;
    set({ screenShareStatus: 'analyzing' });
    try {
      const analysis = await analyzeScreen({ photoDataUri: dataUri });
      
      let context = `The user is looking at a screen titled "${analysis.title}". `;
      context += analysis.summary;
      if (analysis.mainEntities && analysis.mainEntities.length > 0) {
        context += ` Key entities are: ${analysis.mainEntities.join(', ')}.`;
      }
      if (analysis.uiElements && analysis.uiElements.length > 0) {
        context += ` The user can see these UI elements: ${analysis.uiElements.join(', ')}.`;
      }
      if (analysis.keyInformation && Object.keys(analysis.keyInformation).length > 0) {
          const info = Object.entries(analysis.keyInformation).map(([key, value]) => `${key}: ${value}`).join(', ');
          context += ` The screen contains this information: ${info}.`;
      }
      if (analysis.ocrText) {
        context += ` The text on screen is: "${analysis.ocrText}".`;
      }
       if (analysis.suggestedActions && analysis.suggestedActions.length > 0) {
        context += ` The user might want to: ${analysis.suggestedActions.join(' or ')}.`;
      }

      set({ lastVisionSummary: context }); 
      set({ screenShareStatus: 'capturing' });
    } catch (error) {
      console.error("Vision Analysis Error:", error);
      get().addSystemMessage("Vision analysis failed.", true);
      set({ screenShareStatus: 'error' });
    }
  },
  toggleMobileControls: (isOpen) => {
    set((state) => ({ isMobileControlsOpen: isOpen ?? !state.isMobileControlsOpen }));
  },
  speak: async (text) => {
    const isWelcomeMessage = text === welcomeMessage;
    // Do not speak if already speaking, unless it's the welcome message on load
    if (get().isSpeaking && !isWelcomeMessage) return;
    
    set({ isSpeaking: true });
    try {
      const sanitizedText = sanitizeResponse(text);
      if (!sanitizedText) {
        set({ isSpeaking: false });
        return;
      }
      const { audioDataUri } = await textToSpeech({ text: sanitizedText });
      if (audioDataUri) {
        const audio = new Audio(audioDataUri);
        audio.play();
        audio.onended = () => set({ isSpeaking: false });
        audio.onerror = (e) => {
            console.error("Audio playback error:", e);
            set({ isSpeaking: false });
            get().addSystemMessage("Error playing audio.", true);
        };
      } else {
        // If audioDataUri is null (e.g., due to rate limiting), just stop the speaking indicator.
        set({ isSpeaking: false });
      }
    } catch (error) {
      console.error("TTS Error:", error);
      get().addSystemMessage("Text-to-speech failed.", true);
      set({ isSpeaking: false });
    }
  },
  regenerateMessage: async (messageId: string) => {
    if (get().isThinking) return;

    const messages = get().messages;
    const messageIndex = messages.findIndex(m => m.id === messageId);
    
    if (messageIndex === -1 || messages[messageIndex].role !== 'user') return;

    const messageToRegenerate = messages[messageIndex];
    const historyUpToMessage = messages.slice(0, messageIndex);

    set({ 
      isThinking: true,
      messages: [...historyUpToMessage, messageToRegenerate] 
    });

    try {
      const historyForAI = historyUpToMessage
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .slice(-MAX_HISTORY)
        .map(({ role, content }) => ({ role: role as 'user' | 'assistant', content }));

      const { response } = await llmChat({
        prompt: messageToRegenerate.content,
        history: historyForAI,
        model: get().llmModel,
        context: undefined,
        systemPrompt: get().systemPrompt,
      });

      const sanitizedResponse = sanitizeResponse(response);
      get().addAssistantMessage(sanitizedResponse);
      await get().speak(sanitizedResponse);

    } catch (error) {
      console.error("LLM Chat Error (Regenerate):", error);
      get().addSystemMessage("Sorry, I encountered an error during regeneration.", true);
    } finally {
      set({ isThinking: false });
    }
  },
  deleteMessage: (messageId: string) => {
      set(state => {
          const messageIndex = state.messages.findIndex(m => m.id === messageId);
          if (messageIndex === -1) return state;

          if (state.messages[messageIndex].role === 'user' && messageIndex + 1 < state.messages.length && state.messages[messageIndex + 1].role === 'assistant') {
              const newMessages = [...state.messages];
              newMessages.splice(messageIndex, 2);
              return { messages: newMessages };
          }
          
          return { messages: state.messages.filter(m => m.id !== messageId) };
      });
  },
  setEditingMessageId: (id) => set({ editingMessageId: id }),
  updateMessageContent: (id, newContent) => {
    set(state => {
      const messages = state.messages.map(m => m.id === id ? { ...m, content: newContent } : m);
      return { messages, editingMessageId: null };
    });
    const messages = get().messages;
    const messageIndex = messages.findIndex(m => m.id === id);
    if (messageIndex !== -1) {
      get().regenerateMessage(id);
    }
  },
}));

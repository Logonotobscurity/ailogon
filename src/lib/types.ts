export type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
};

export type LlmModel = 
  | "gemini-1.5-flash" 
  | "gemini-1.5-pro"
  | "gemini-2.5-flash"
  | "claude-3-haiku" 
  | "claude-3-sonnet"
  | "claude-3-opus"
  | "gpt-4o"
  | "gpt-4-turbo"
  | "deepseek-coder"
  | "mistral-large"
  | "llama3-70b";

export const llmModelNames: Record<LlmModel, string> = {
    'gemini-1.5-flash': 'Gemini 1.5 Flash',
    'gemini-1.5-pro': 'Gemini 1.5 Pro',
    'gemini-2.5-flash': 'Gemini 2.5 Flash',
    'claude-3-haiku': 'Claude 3 Haiku',
    'claude-3-sonnet': 'Claude 3 Sonnet',
    'claude-3-opus': 'Claude 3 Opus',
    'gpt-4o': 'GPT-4o',
    'gpt-4-turbo': 'GPT-4 Turbo',
    'deepseek-coder': 'DeepSeek Coder',
    'mistral-large': 'Mistral Large',
    'llama3-70b': 'Llama 3 70B'
}

export type ScreenShareStatus = "idle" | "capturing" | "analyzing" | "error";

export type VideoSource = "screen" | "webcam" | "none";

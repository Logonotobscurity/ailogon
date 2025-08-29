
"use client";

import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { Header } from "./header";
import { ControlsPanel } from "./controls-panel";
import { ChatPanel } from "./chat-panel";
import { ScreenShareView } from "./screen-share-view";
import { MobileControls } from "./mobile-controls";
import { useStore } from "@/hooks/use-store";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { PageExplainer } from "./page-explainer";
import { usePageContext } from "@/hooks/use-page-context";

export function MainLayout() {
  useKeyboardShortcuts();
  usePageContext('Home');

  const { videoSource, speak, messages, isPageExplainerOpen, togglePageExplainer } = useStore((s) => ({
    videoSource: s.videoSource,
    speak: s.speak,
    messages: s.messages,
    isPageExplainerOpen: s.isPageExplainerOpen,
    togglePageExplainer: s.togglePageExplainer
  }));
  const isVideoActive = videoSource !== 'none';

  useEffect(() => {
    // Speak the initial message on load
    const initialMessage = messages.find(m => m.role === 'assistant');
    if (initialMessage && messages.length === 1) {
      speak(initialMessage.content);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:flex md:w-72 lg:w-80 border-r">
            <ControlsPanel />
        </div>
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <div className={cn(
              "flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-2 sm:p-4 overflow-y-auto",
               "pb-24 md:pb-4" // Add padding for the mobile controls button
            )}> 
            <div className={cn(
                "flex flex-col", 
                !isVideoActive && "md:col-span-2"
            )}>
                <ChatPanel />
            </div>
            {isVideoActive && (
              <div className="flex flex-col">
                <ScreenShareView />
              </div>
            )}
          </div>
           <div className="fixed bottom-6 right-6 z-50 hidden md:block">
                <Button
                    size="icon"
                    className="rounded-full shadow-lg h-14 w-14"
                    aria-label="Explain Page"
                    onClick={() => togglePageExplainer(true)}
                >
                    <Sparkles className="h-6 w-6" />
                </Button>
            </div>
        </main>
      </div>
      <MobileControls />
      <PageExplainer />
    </div>
  );
}


"use client";

import { useEffect } from 'react';
import { useStore } from '@/hooks/use-store';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Bot, Loader2, Sparkles, Volume2 } from 'lucide-react';

export function PageExplainer() {
  const {
    isPageExplainerOpen,
    togglePageExplainer,
    explainPage,
    pageContext,
    pageExplanation,
    isPageExplainerLoading,
    speak,
    isSpeaking,
  } = useStore((s) => ({
    isPageExplainerOpen: s.isPageExplainerOpen,
    togglePageExplainer: s.togglePageExplainer,
    explainPage: s.explainPage,
    pageContext: s.pageContext,
    pageExplanation: s.pageExplanation,
    isPageExplainerLoading: s.isPageExplainerLoading,
    speak: s.speak,
    isSpeaking: s.isSpeaking,
  }));

  useEffect(() => {
    if (isPageExplainerOpen) {
      explainPage();
    }
  }, [isPageExplainerOpen, explainPage]);

  const handleSpeak = () => {
    if (pageExplanation) {
      speak(pageExplanation);
    }
  }

  return (
    <Sheet open={isPageExplainerOpen} onOpenChange={togglePageExplainer}>
      <SheetContent side="bottom" className="max-h-[60vh] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>Page Guide</span>
          </SheetTitle>
          <SheetDescription>
            Here's a quick overview of the "{pageContext}" page.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4 flex-1 overflow-y-auto">
          {isPageExplainerLoading ? (
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin" />
              <p className="text-lg">Analyzing page...</p>
            </div>
          ) : (
            <div className="flex items-start gap-4">
               <div className="hidden sm:flex bg-primary/10 text-primary p-3 rounded-full border border-primary/20">
                    <Bot className="h-6 w-6" />
                </div>
              <p className="text-lg leading-relaxed">{pageExplanation}</p>
            </div>
          )}
        </div>
        <div className="flex justify-end border-t pt-4">
          <Button onClick={handleSpeak} disabled={isPageExplainerLoading || isSpeaking || !pageExplanation}>
            <Volume2 className="mr-2 h-4 w-4" />
            {isSpeaking ? 'Playing...' : 'Read Aloud'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

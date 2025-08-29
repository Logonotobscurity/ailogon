
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Mic, Sparkles } from "lucide-react";
import { ControlsPanel } from "./controls-panel";
import { useStore } from "@/hooks/use-store";

export function MobileControls() {
  const { 
    isMobileControlsOpen, 
    toggleMobileControls,
    togglePageExplainer
  } = useStore((s) => ({
    isMobileControlsOpen: s.isMobileControlsOpen,
    toggleMobileControls: s.toggleMobileControls,
    togglePageExplainer: s.togglePageExplainer,
  }));

  // Hide on desktop
  return (
    <div className="md:hidden fixed bottom-6 flex items-center justify-center w-full z-50 gap-4">
      
       <Button
          size="icon"
          variant="outline"
          className="rounded-full shadow-lg h-14 w-14 bg-background/80 backdrop-blur-md"
          aria-label="Explain Page"
          onClick={() => togglePageExplainer(true)}
      >
          <Sparkles className="h-6 w-6" />
      </Button>

      <Sheet open={isMobileControlsOpen} onOpenChange={toggleMobileControls}>
        <SheetTrigger asChild>
          <Button 
            size="icon"
            className="rounded-full shadow-lg h-16 w-16"
            aria-label="Open Controls"
            >
            <Mic className="h-7 w-7" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[85vh] flex flex-col p-4">
          <SheetHeader className="p-0">
            <SheetTitle className="text-center">Controls</SheetTitle>
          </SheetHeader>
          <div className="pt-4 flex-1 min-h-0 overflow-y-auto">
            <ControlsPanel />
          </div>
        </SheetContent>
      </Sheet>

       <div className="h-14 w-14" />
    </div>
  );
}

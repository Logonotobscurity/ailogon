"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/hooks/use-store";
import {
  Mic,
  MicOff,
  ScreenShare,
  ScreenShareOff,
  Bot,
  User,
  Camera,
  CameraOff,
} from "lucide-react";
import { AudioVisualizer } from "./audio-visualizer";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { llmModelNames, LlmModel, VideoSource } from "@/lib/types";
import { Label } from "../ui/label";
import { useStt } from "@/hooks/use-stt";
import { cn } from "@/lib/utils";

export function ControlsPanel() {
  const {
    isSttActive,
    toggleStt,
    videoSource,
    toggleVideoSource,
    isSpeaking,
    llmModel,
    setLlmModel,
  } = useStore((s) => ({
    isSttActive: s.isSttActive,
    toggleStt: s.toggleStt,
    videoSource: s.videoSource,
    toggleVideoSource: s.toggleVideoSource,
    isSpeaking: s.isSpeaking,
    llmModel: s.llmModel,
    setLlmModel: s.setLlmModel,
  }));

  const { analyserNode, isSupported } = useStt();

  const handleVideoToggle = (source: VideoSource) => {
    toggleVideoSource(source);
  };

  const VisualizerCard = ({ title, icon: Icon, children, className }: { title: string, icon: React.ElementType, children: React.ReactNode, className?: string }) => (
     <Card className={cn("relative overflow-hidden flex-1 flex flex-col", className)}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="relative z-10 flex flex-col flex-1">
            <CardHeader className="p-2 sm:p-4">
                <CardTitle className="text-sm sm:text-base flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-2 sm:p-4 pt-0 flex-1 flex items-center justify-center">
                {children}
            </CardContent>
        </div>
    </Card>
  );

  return (
    <TooltipProvider>
      <div className="flex flex-col h-full p-2 md:p-4 space-y-4 bg-card rounded-lg">
        <div className="grid grid-cols-3 gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={isSttActive ? "destructive" : "outline"}
                size="lg"
                className="rounded-xl h-20 flex-col gap-2 text-xs"
                onClick={toggleStt}
                disabled={!isSupported}
              >
                {isSttActive ? (
                  <MicOff className="h-6 w-6" />
                ) : (
                  <Mic className="h-6 w-6" />
                )}
                <span>{isSttActive ? "Mute" : "Unmute"}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                {isSttActive
                  ? "Mute Microphone (Ctrl+M)"
                  : "Unmute Microphone (Ctrl+M)"}
              </p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={videoSource === "webcam" ? "destructive" : "outline"}
                size="lg"
                className="rounded-xl h-20 flex-col gap-2 text-xs"
                onClick={() => handleVideoToggle("webcam")}
              >
                {videoSource === "webcam" ? (
                  <CameraOff className="h-6 w-6" />
                ) : (
                  <Camera className="h-6 w-6" />
                )}
                 <span>Camera</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                {videoSource === "webcam"
                  ? "Stop Webcam (Ctrl+V)"
                  : "Start Webcam (Ctrl+V)"}
              </p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={videoSource === "screen" ? "destructive" : "outline"}
                size="lg"
                className="rounded-xl h-20 flex-col gap-2 text-xs"
                onClick={() => handleVideoToggle("screen")}
              >
                {videoSource === "screen" ? (
                  <ScreenShareOff className="h-6 w-6" />
                ) : (
                  <ScreenShare className="h-6 w-6" />
                )}
                 <span>Share</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                {videoSource === "screen"
                  ? "Stop Sharing (Ctrl+S)"
                  : "Share Screen (Ctrl+S)"}
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
        
        <div className="space-y-2">
          <Label>Language Model</Label>
          <Select
            value={llmModel}
            onValueChange={(v) => setLlmModel(v as LlmModel)}
          >
            <SelectTrigger className="w-full h-11 text-base">
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(llmModelNames).map(([id, name]) => (
                <SelectItem key={id} value={id} className="text-base">
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 space-y-4 flex flex-col min-h-0">
            <VisualizerCard title="You" icon={User}>
                <AudioVisualizer analyserNode={analyserNode || undefined} isActive={isSttActive} />
            </VisualizerCard>
            <VisualizerCard title="Agent" icon={Bot}>
                <AudioVisualizer isActive={isSpeaking} />
            </VisualizerCard>
        </div>
      </div>
    </TooltipProvider>
  );
}

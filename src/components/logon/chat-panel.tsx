
"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/hooks/use-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CornerDownLeft, Loader2, UploadCloud, Briefcase, ShoppingCart, Sparkles, Paperclip, Youtube, FileUp } from "lucide-react";
import { Message } from "./message";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "../ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";


const ALL_SUGGESTIONS = [
    "What is the capital of France?",
    "Create a Google Doc titled 'My Project Ideas'.",
    "Set a reminder in 15 minutes to check on the deployment.",
    "Schedule a meeting with 'John Doe' for tomorrow at 2 PM.",
    "Describe the journey from the Eiffel Tower to the Louvre by foot.",
    "What's the traffic like from 'Lagos' to 'Ibadan'?",
    "Generate some prayer points for guidance.",
    "Draft a competitive analysis for a new ride-hailing service entering the Lagos market."
];

const PromptSuggestion = ({ text, onClick }: { text: string, onClick: (text: string) => void }) => (
    <button 
        onClick={() => onClick(text)}
        className="text-sm p-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors text-left"
    >
        {text}
    </button>
);

const SuggestionCard = ({ href, icon: Icon, title, description }: { href: string, icon: React.ElementType, title: string, description: string }) => (
    <Link href={href} className="block relative overflow-hidden rounded-2xl bg-card/80 backdrop-blur-xl border border-border shadow-lg cursor-pointer hover:bg-secondary/60 hover:border-primary hover:shadow-primary/20 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="relative z-10 p-3 md:p-4 flex items-center gap-3">
            <Icon className="h-6 w-6 text-primary" />
            <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
        </div>
    </Link>
);


const ChatSuggestions = ({ onSuggestionClick }: { onSuggestionClick: (text: string) => void }) => {
    
    const [randomSuggestions, setRandomSuggestions] = useState<string[]>([]);

    useEffect(() => {
        const shuffled = [...ALL_SUGGESTIONS].sort(() => 0.5 - Math.random());
        setRandomSuggestions(shuffled.slice(0, 4));
    }, []);

    return (
        <div className="p-4 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <SuggestionCard 
                    href="/marketplace"
                    icon={ShoppingCart}
                    title="Explore the Marketplace"
                    description="Discover pre-built agents."
                 />
                 <SuggestionCard 
                    href="/vendors"
                    icon={Briefcase}
                    title="Become a Vendor"
                    description="Partner with Logon AI."
                 />
            </div>
           <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2 text-muted-foreground"><Sparkles className="h-4 w-4" /> Try a prompt</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {randomSuggestions.map(prompt => (
                        <PromptSuggestion key={prompt} text={prompt} onClick={onSuggestionClick} />
                    ))}
                </div>
           </div>
        </div>
    );
};


export function ChatPanel() {
  const { messages, sttTranscript, addUserMessage, isThinking, editingMessageId } = useStore((s) => ({
    messages: s.messages,
    sttTranscript: s.sttTranscript,
    addUserMessage: s.addUserMessage,
    isThinking: s.isThinking,
    editingMessageId: s.editingMessageId,
  }));
  const [inputValue, setInputValue] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  useEffect(() => {
    setInputValue(sttTranscript);
  }, [sttTranscript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isThinking) {
      addUserMessage(inputValue.trim());
      setInputValue("");
    }
  };

  const handleSuggestionClick = (text: string) => {
      if (!isThinking) {
        addUserMessage(text);
        setInputValue("");
      }
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setTimeout(() => {
        setIsDragging(false);
    }, 200);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const processFile = (file: File) => {
      if (!file) return;

      const allowedTypes = ['text/plain', 'text/markdown', 'application/json', 'text/xml', 'application/javascript', 'text/html'];
      
      if (file.type.startsWith('image/')) {
         const reader = new FileReader();
         reader.onloadend = () => {
           const base64data = reader.result as string;
           console.log(`Image file ${file.name} read as data URL.`);
           addUserMessage(`Received image: "${file.name}". Analysis will follow.`);
         };
         reader.readAsDataURL(file);
      } else if (allowedTypes.includes(file.type) || file.name.endsWith('.md') || file.name.endsWith('.txt')) {
        const reader = new FileReader();
        reader.onload = (loadEvent) => {
          const content = loadEvent.target?.result as string;
          if (content) {
              addUserMessage(`Analyzing the following document: "${file.name}"\n\n---\n\n${content}`);
          }
        };
        reader.onerror = () => {
            toast({
              variant: 'destructive',
              title: 'File Read Error',
              description: `Could not read the file ${file.name}.`,
          });
        }
        reader.readAsText(file);
      } else {
        toast({
          variant: 'destructive',
          title: 'Unsupported File Type',
          description: `Cannot upload ${file.name}. Please upload a supported file (text, image).`,
        });
      }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        processFile(file);
    }
  };
  
  const hasStartedConversation = messages.some(m => m.role === 'user');

  return (
    <div 
        className="flex flex-col h-full bg-card rounded-lg border shadow-sm relative"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
    >
        {isDragging && (
            <div className="absolute inset-0 bg-primary/20 border-2 border-dashed border-primary rounded-lg flex flex-col items-center justify-center z-10">
                <UploadCloud className="h-12 w-12 text-primary animate-bounce" />
                <p className="mt-4 text-lg font-semibold text-primary">Drop files to upload</p>
            </div>
        )}
        <ScrollArea className="flex-1" viewportRef={viewportRef}>
            <div className={cn("p-2 sm:p-4 space-y-4 sm:space-y-6", isDragging && "opacity-50")}>
            {messages.map((msg) => (
                <Message key={msg.id} message={msg} />
            ))}
            {isThinking && messages[messages.length - 1]?.role === "user" && !editingMessageId && (
                <Message
                message={{
                    id: 'thinking',
                    role: 'assistant',
                    content: ' ',
                    timestamp: '',
                }}
                />
            )}
            </div>
            {!hasStartedConversation && <ChatSuggestions onSuggestionClick={handleSuggestionClick} />}
      </ScrollArea>
      <div className={cn("p-2 sm:p-4 border-t bg-background/50 rounded-b-lg", isDragging && "opacity-50")}>
        <form onSubmit={handleSubmit} className="relative">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message or use your voice..."
            className="pr-24 sm:pr-32 h-12 text-base"
            disabled={isThinking || isDragging}
            autoFocus
          />
          <div className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="h-9 w-9" disabled={isThinking}>
                    <Paperclip className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Attachments</h4>
                    <p className="text-sm text-muted-foreground">
                      Add files or media to your conversation.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isThinking}>
                        <FileUp className="mr-2 h-4 w-4" /> Upload from Computer
                    </Button>
                     <Input 
                        id="file-upload" 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        onChange={handleFileChange}
                        accept="image/*,text/plain,.md,.json,.xml"
                        disabled={isThinking}
                     />
                    <div className="relative">
                      <Input
                        id="video-url-input"
                        type="text"
                        placeholder="Enter YouTube URL..."
                        className="pr-10"
                        disabled={isThinking}
                        onKeyDown={(e) => {
                           if (e.key === 'Enter') {
                             // Placeholder for URL submission
                             toast({ title: "URL Submitted", description: "URL processing is not yet implemented."})
                           }
                        }}
                      />
                       <Youtube className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Button
              type="submit"
              size="icon"
              className="h-9 w-9"
              disabled={isThinking || !inputValue.trim()}
            >
              {isThinking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
            <div className="hidden md:flex items-center gap-1 text-xs text-muted-foreground border rounded-md px-1.5 py-0.5">
              <CornerDownLeft className="h-3 w-3" /> Enter
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

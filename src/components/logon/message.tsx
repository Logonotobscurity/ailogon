
"use client";

import { cn } from "@/lib/utils";
import type { Message as MessageType } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User, AlertTriangle, Loader2, Edit, RefreshCw, Trash2, Check, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useStore } from "@/hooks/use-store";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const [isClient, setIsClient] = useState(false);
  const { 
      regenerateMessage, 
      deleteMessage,
      editingMessageId,
      setEditingMessageId,
      updateMessageContent,
  } = useStore((s) => ({
      regenerateMessage: s.regenerateMessage,
      deleteMessage: s.deleteMessage,
      editingMessageId: s.editingMessageId,
      setEditingMessageId: s.setEditingMessageId,
      updateMessageContent: s.updateMessageContent,
  }));
  
  const isEditing = editingMessageId === message.id;
  const [editedContent, setEditedContent] = useState(message.content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);


  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [isEditing]);

  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <AlertTriangle className="h-4 w-4" />
        <p>{message.content}</p>
        <p>{isClient ? message.timestamp : null}</p>
      </div>
    );
  }
  
  const isThinking = message.id === 'thinking';

  const handleRegenerate = () => {
      if (message.role === 'user') {
          regenerateMessage(message.id);
      }
  }
  const handleDelete = () => {
      deleteMessage(message.id);
  }
  const handleEdit = () => {
      setEditedContent(message.content);
      setEditingMessageId(message.id);
  }

  const handleCancelEdit = () => {
      setEditingMessageId(null);
      setEditedContent(message.content);
  }

  const handleSaveEdit = () => {
      if (editedContent.trim() !== message.content.trim()) {
          updateMessageContent(message.id, editedContent.trim());
      }
      setEditingMessageId(null);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    }
    if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const UserMessageActions = () => (
    <div className={cn(
        "flex shrink-0 items-center justify-end gap-1.5 transition-opacity duration-300",
        "sm:opacity-0 sm:group-hover:opacity-100", // Only show on hover on sm+ screens
    )}>
        <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <button onClick={handleEdit} className="p-1.5 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Edit className="h-4 w-4" />
                </button>
            </TooltipTrigger>
            <TooltipContent side="top"><p>Edit & Regenerate</p></TooltipContent>
        </Tooltip>
        <Tooltip>
            <TooltipTrigger asChild>
                    <button onClick={handleRegenerate} className="p-1.5 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                    <RefreshCw className="h-4 w-4" />
                </button>
            </TooltipTrigger>
            <TooltipContent side="top"><p>Regenerate</p></TooltipContent>
        </Tooltip>
        <Tooltip>
            <TooltipTrigger asChild>
                    <button onClick={handleDelete} className="p-1.5 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Trash2 className="h-4 w-4" />
                </button>
            </TooltipTrigger>
            <TooltipContent side="top"><p>Delete</p></TooltipContent>
        </Tooltip>
        </TooltipProvider>
    </div>
  );

  return (
    <div
      className={cn(
        "flex items-start gap-2 sm:gap-3 group w-full",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <Avatar className="hidden sm:flex h-9 w-9 border-2 border-primary/20">
          <AvatarFallback className="bg-primary/10 text-primary">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
        <div
            className={cn(
            "max-w-[85%] sm:max-w-sm md:max-w-md lg:max-w-lg px-3 sm:px-4 py-2 sm:py-3 rounded-2xl flex flex-col min-h-[3rem]",
            isUser
                ? "bg-primary text-primary-foreground rounded-br-md"
                : "bg-secondary text-secondary-foreground rounded-bl-md"
            )}
        >
            {isThinking ? (
            <div className="flex items-center justify-center p-2">
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
            ) : isEditing ? (
                <div className="space-y-2">
                    <Textarea
                        ref={textareaRef}
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="bg-transparent text-primary-foreground resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 text-base"
                        rows={1}
                    />
                    <div className="flex justify-end gap-2">
                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={handleSaveEdit}>
                            <Check className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={handleCancelEdit}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ) : (
            <>
                <p className="whitespace-pre-wrap text-base">{message.content}</p>
                {message.timestamp && (
                <p
                    className={cn(
                    "text-xs mt-1.5",
                    isUser ? "text-primary-foreground/70 text-right" : "text-muted-foreground"
                    )}
                >
                    {isClient ? message.timestamp : null}
                </p>
                )}
            </>
            )}
        </div>

        {isUser && !isEditing && (
            <div className="mt-1.5">
                <UserMessageActions />
            </div>
        )}
      </div>

    </div>
  );
}


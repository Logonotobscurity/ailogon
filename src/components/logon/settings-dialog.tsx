
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { Separator } from "../ui/separator";
import { useStore, type AgentConfig } from "@/hooks/use-store";

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDialog({ isOpen, onClose }: SettingsDialogProps) {
    const { agentConfig, updateAndApplyAgentConfig, isThinking } = useStore(s => ({
        agentConfig: s.agentConfig,
        updateAndApplyAgentConfig: s.updateAndApplyAgentConfig,
        isThinking: s.isThinking,
    }));
    
    const [localConfig, setLocalConfig] = useState<AgentConfig>(agentConfig);

    useEffect(() => {
        setLocalConfig(agentConfig);
    }, [agentConfig, isOpen]);

    const handleFieldChange = (field: keyof AgentConfig, value: string) => {
        setLocalConfig(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveChanges = () => {
        updateAndApplyAgentConfig(localConfig);
        onClose();
    };

    return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Agent Settings</DialogTitle>
          <DialogDescription>
            Customize the behavior and appearance of your AI agent.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="agent" className="flex flex-col h-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="agent">Agent</TabsTrigger>
            <TabsTrigger value="prompts">Prompts</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
            <TabsTrigger value="enterprise">Enterprise</TabsTrigger>
          </TabsList>
          <div className="flex-1 overflow-y-auto p-1">
          <TabsContent value="agent" className="mt-4 space-y-6 px-2">
            <div className="space-y-2">
                <Label htmlFor="agent-name">Agent Name</Label>
                <Input id="agent-name" value={localConfig.name} onChange={(e) => handleFieldChange('name', e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="agent-intro">Introduction</Label>
                <Input id="agent-intro" value={localConfig.intro} onChange={(e) => handleFieldChange('intro', e.target.value)} placeholder="e.g., How can I help you today?" />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="agent-personality">Personality</Label>
                    <Select value={localConfig.personality} onValueChange={(v) => handleFieldChange('personality', v)}>
                        <SelectTrigger id="agent-personality">
                            <SelectValue placeholder="Select personality" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Friendly">Friendly</SelectItem>
                            <SelectItem value="Professional">Professional</SelectItem>
                            <SelectItem value="Witty">Witty</SelectItem>
                            <SelectItem value="Formal">Formal</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="response-style">Response Style</Label>
                    <Select value={localConfig.responseStyle} onValueChange={(v) => handleFieldChange('responseStyle', v)}>
                        <SelectTrigger id="response-style">
                            <SelectValue placeholder="Select style" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Concise">Concise</SelectItem>
                            <SelectItem value="Detailed">Detailed</SelectItem>
                            <SelectItem value="Step-by-step">Step-by-step</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </TabsContent>
          <TabsContent value="prompts" className="mt-4 space-y-6 px-2">
            <div className="space-y-2">
                <Label htmlFor="system-prompt">System Prompt</Label>
                <Textarea id="system-prompt" value={localConfig.basePrompt} onChange={(e) => handleFieldChange('basePrompt', e.target.value)} className="h-48" />
            </div>
            <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-2">
                    <Label>Industry Templates</Label>
                     <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a template" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="support">Customer Support</SelectItem>
                            <SelectItem value="sales">Sales Assistant</SelectItem>
                            <SelectItem value="tutor">Academic Tutor</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center space-x-2 mt-6">
                    <Switch id="ab-toggle" />
                    <Label htmlFor="ab-toggle">A/B Test Prompts</Label>
                </div>
            </div>
          </TabsContent>
          <TabsContent value="technical" className="mt-4 space-y-6 px-2">
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                     <h3 className="font-medium">Audio</h3>
                     <div className="space-y-2">
                        <Label>Audio Quality</Label>
                         <Select defaultValue="high">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="low">Low</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>
                </div>
                <div className="space-y-4">
                     <h3 className="font-medium">Video</h3>
                     <div className="space-y-2">
                        <Label>Video Quality</Label>
                         <Select defaultValue="1080p">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1080p">1080p</SelectItem>
                                <SelectItem value="720p">720p</SelectItem>
                                <SelectItem value="480p">480p</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>
                </div>
            </div>
             <Separator />
             <div className="space-y-4">
                <h3 className="font-medium">Privacy & Network</h3>
                <div className="flex items-center justify-between">
                    <Label htmlFor="network-fallback">Network Fallback</Label>
                    <Switch id="network-fallback" defaultChecked/>
                </div>
                 <div className="flex items-center justify-between">
                    <Label htmlFor="privacy-toggle">Anonymize usage data</Label>
                    <Switch id="privacy-toggle" />
                </div>
             </div>
          </TabsContent>
          <TabsContent value="enterprise" className="mt-4 space-y-6 px-2">
            <p className="text-sm text-muted-foreground">Enterprise features are managed by your organization administrator.</p>
             <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <Label htmlFor="multi-user" className="text-muted-foreground">Multi-user</Label>
                    <Switch id="multi-user" disabled checked />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="analytics-toggle" className="text-muted-foreground">Enable Analytics</Label>
                    <Switch id="analytics-toggle" disabled checked />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="data-retention" className="text-muted-foreground">Data Retention (days)</Label>
                    <Input id="data-retention" value="90" disabled />
                </div>
            </div>
          </TabsContent>
          </div>
        </Tabs>
        </div>
        <DialogFooter className="pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSaveChanges} disabled={isThinking}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

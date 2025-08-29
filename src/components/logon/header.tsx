
"use client";

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/hooks/use-store";
import { Bot, Cpu, Signal, Settings, Menu, ShoppingCart, Briefcase, Handshake } from "lucide-react";
import { SettingsDialog } from "./settings-dialog";
import { useState } from "react";
import Link from "next/link";
import { Button } from "../ui/button";

export function Header() {
  const { isThinking } = useStore((s) => ({
    isThinking: s.isThinking,
  }));
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navLinks = [
    { href: "/marketplace", icon: ShoppingCart, label: "Marketplace" },
    { href: "/vendors", icon: Briefcase, label: "Vendors" },
    { href: "/connect", icon: Handshake, label: "Connect" },
  ];

  return (
    <>
      <TooltipProvider>
        <header className="flex items-center justify-between px-4 py-3 border-b shrink-0 h-16 bg-card/50 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg shadow-inner">
                <Bot className="text-primary-foreground h-7 w-7" />
              </div>
              <div className="flex flex-col">
                  <h1 className="text-xl font-bold tracking-tighter text-foreground">
                    Logon AI
                  </h1>
                  <p className="text-xs text-muted-foreground">Realtime Conversational Agent</p>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, icon: Icon, label }) => (
                <Tooltip key={href}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" asChild>
                            <Link href={href}>
                                <Icon className="h-5 w-5 lg:mr-2" />
                                <span className="hidden lg:inline">{label}</span>
                            </Link>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent className="lg:hidden">
                        <p>{label}</p>
                    </TooltipContent>
                </Tooltip>
              ))}
            </div>

            <Menubar className="border-none bg-transparent shadow-none md:hidden">
              <MenubarMenu>
                <MenubarTrigger className="p-2 rounded-md hover:bg-accent cursor-pointer flex">
                  <Menu className="h-5 w-5" />
                </MenubarTrigger>
                <MenubarContent>
                    {navLinks.map(link => (
                        <MenubarItem key={link.href} asChild><Link href={link.href}>{link.label}</Link></MenubarItem>
                    ))}
                    <MenubarSeparator />
                    <MenubarItem onSelect={() => setIsSettingsOpen(true)}>
                        Settings
                    </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>

            <Badge
              variant={isThinking ? "default" : "secondary"}
              className="transition-all duration-300 h-9 px-2 sm:px-3"
            >
              {isThinking ? (
                <Cpu className="h-4 w-4 mr-2 animate-pulse" />
              ) : (
                <Signal className="h-4 w-4 mr-2" />
              )}
              <span className="hidden sm:inline">{isThinking ? "Processing" : "Online"}</span>
            </Badge>
            
            <div className="hidden md:flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" onClick={() => setIsSettingsOpen(true)}>
                      <Settings className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Settings</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </header>
      </TooltipProvider>
      <SettingsDialog isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}


import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Bot, BookOpen, ThumbsUp, Users, Rss, MessageSquare, Code, Twitter, Send, Sparkles, Briefcase, ShoppingCart } from "lucide-react";
import React from "react";
import { submitForm } from "@/ai/flows/submit-form";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePageContext } from "@/hooks/use-page-context";
import { useStore } from "@/hooks/use-store";
import { PageExplainer } from "./page-explainer";
import { PageExplainerTrigger } from "./page-explainer-trigger";
import { SupportForm } from "./support-form";

const socialLinks = [
    { name: 'GitHub', icon: Code, url: '#' },
    { name: 'X / Twitter', icon: Twitter, url: '#' },
    { name: 'Discord', icon: MessageSquare, url: '#' },
    { name: 'Substack', icon: Rss, url: '#' },
    { name: 'Medium', icon: Rss, url: '#' },
    { name: 'Telegram', icon: Send, url: '#' },
]

export const CONNECT_CONTENT = [
    {
        icon: BookOpen,
        title: 'Documentation',
        description: 'Explore our comprehensive guides, API references, and tutorials to get the most out of the Logon AI platform.',
        linkText: 'Read Docs',
        link: '#',
    },
    {
        icon: Users,
        title: 'Community Forums',
        description: 'Join the discussion, ask questions, and share your projects with other developers and our team.',
        linkText: 'Visit Forums',
        link: '#',
    },
    {
        icon: ThumbsUp,
        title: 'Provide Feedback',
        description: 'Have a feature request or a suggestion? We\'d love to hear from you. Help us shape the future of Logon AI.',
        linkText: 'Give Feedback',
        link: '#',
    },
];

const ConnectCard = ({ icon: Icon, title, description, linkText, link }: { icon: React.ElementType, title: string, description: string, linkText: string, link: string }) => (
    <Card className={cn(
        "relative overflow-hidden text-center flex flex-col",
        "cursor-pointer hover:bg-secondary/60 hover:border-primary hover:shadow-primary/20 transition-all duration-300",
        "bg-card/80 backdrop-blur-xl border border-border"
    )}>

        <div className="relative z-10 flex flex-col h-full">
            <CardHeader className="items-center">
                <div className="bg-primary/10 p-3 sm:p-4 rounded-full mb-4">
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                </div>
                <CardTitle className="text-lg sm:text-xl">{title}</CardTitle>
                <CardDescription className="px-2">{description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end mt-auto">
                <Button asChild>
                    <Link href={link}>{linkText}</Link>
                </Button>
            </CardContent>
        </div>
    </Card>
);

export function ConnectPage() {
  const pageContext = `The 'Connect With Us' page provides multiple ways for users to engage with Logon AI. It includes links to resources like: ${CONNECT_CONTENT.map(c => c.title).join(', ')}. It also has a list of social media channels and a dedicated contact form for support inquiries.`;
  
  return (
    <div className="bg-background min-h-screen relative">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="p-1.5 sm:p-2 bg-primary rounded-lg shadow-inner">
                        <Bot className="text-primary-foreground h-5 w-5 sm:h-7 sm:w-7" />
                    </div>
                </Link>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tighter">Connect With Us</h1>
              </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" asChild>
                        <Link href="/marketplace">
                            <ShoppingCart className="h-5 w-5 mr-2" />
                            Marketplace
                        </Link>
                    </Button>
                    <Button variant="ghost" asChild>
                        <Link href="/vendors">
                            <Briefcase className="h-5 w-5 mr-2" />
                            Vendors
                        </Link>
                    </Button>
                </div>
          </div>
      </header>

      <main className="container py-8 md:py-12">
        <section className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter mb-4">Get Involved</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Whether you're looking for documentation, want to join our community, or need support, here are all the ways to connect with Logon AI.
          </p>
        </section>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {CONNECT_CONTENT.map(item => <ConnectCard key={item.title} {...item} />)}
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
                <div>
                    <h3 className="text-2xl font-bold tracking-tight mb-4">Follow Our Journey</h3>
                    <p className="text-muted-foreground mb-6">Stay up-to-date with the latest news, product announcements, and tutorials.</p>
                    <div className="space-y-3">
                    {socialLinks.map(({ name, icon: Icon, url }) => (
                        <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors font-medium">
                            <Icon className="h-6 w-6 text-primary" />
                            <span>{name}</span>
                        </a>
                    ))}
                    </div>
                </div>
            </div>
             <div className="lg:col-span-3">
                <SupportForm />
            </div>
        </div>

      </main>
       <footer className="container py-8 mt-12 sm:mt-16 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Logon AI. All rights reserved.</p>
      </footer>
       <PageExplainerTrigger pageName="Connect" context={pageContext} />
       <PageExplainer />
    </div>
  );
}

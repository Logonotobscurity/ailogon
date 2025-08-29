
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Bot, Briefcase, Handshake, ShoppingCart, Sparkles, Tag, Star, Loader2, Search } from "lucide-react";
import React, { useState, useMemo } from "react";
import { marketplaceProducts, customMarketplaceCategories, type MarketplaceProduct, industryCategories } from "@/data/marketplace-data";
import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';
import { PageExplainer } from "./page-explainer";
import { PageExplainerTrigger } from "./page-explainer-trigger";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { submitForm } from "@/ai/flows/submit-form";
import { Input } from "../ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../ui/select";


const JoinWaitlistDialog = ({ productName, open, onOpenChange }: { productName: string, open: boolean, onOpenChange: (open: boolean) => void }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.target as HTMLFormElement);
        const agentSuggestion = formData.get('agent-suggestion') as string;
        const lifeAspect = formData.get('life-aspect') as string;

        try {
            const response = await submitForm({
                formType: 'waitlist',
                name: formData.get('full-name') as string,
                email: formData.get('email') as string,
                message: `Product: ${productName}\n\nAgent Suggestion: ${agentSuggestion}\n\nLife Aspect: ${lifeAspect}`,
            });

            if (response.success) {
                toast({
                    title: "Added to Waitlist!",
                    description: "Thank you for your feedback. We'll notify you when new agents are available.",
                });
                onOpenChange(false);
            } else {
                toast({
                    variant: 'destructive',
                    title: "Submission Failed",
                    description: response.message,
                });
            }
        } catch (error) {
            console.error('Form submission error:', error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'An unexpected error occurred. Please try again later.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Join the Waitlist for "{productName}"</DialogTitle>
                    <DialogDescription>
                        This agent is coming soon! Tell us what you'd like to see. Your feedback will help us build better automations for you.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="full-name">Full Name</Label>
                            <Input id="full-name" name="full-name" required placeholder="John Doe" disabled={isSubmitting} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" required placeholder="john.doe@example.com" disabled={isSubmitting} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="agent-suggestion">What kind of agent or automation are you looking for?</Label>
                        <Textarea id="agent-suggestion" name="agent-suggestion" required placeholder="e.g., An agent that automatically organizes my receipts for expense reports..." disabled={isSubmitting} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="life-aspect">What aspect of your life would you love to automate?</Label>
                        <Textarea id="life-aspect" name="life-aspect" required placeholder="e.g., Managing my personal finances, planning weekly meals, scheduling appointments..." disabled={isSubmitting} />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="animate-spin" /> : 'Join Waitlist & Submit Feedback'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};


const ProductCard = ({ name, description, tags, isTrending, onClick }: Omit<MarketplaceProduct, 'id' | 'category' | 'industry'> & { onClick: () => void }) => {
    return (
    <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={cn(
            "relative overflow-hidden rounded-2xl border flex-shrink-0 w-72 sm:w-80",
            "cursor-pointer group h-full flex flex-col",
            "bg-background/70 backdrop-blur-lg",
            "hover:border-primary/40 transition-colors duration-300",
            "border-border/20 shadow-lg hover:shadow-primary/20"
        )}
    >
        {isTrending && (
             <div className="absolute top-3 right-3 z-20 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <Star className="h-3 w-3" />
                <span>Trending</span>
            </div>
        )}

        <div className="relative z-10 p-4 sm:p-5 flex flex-col h-full text-card-foreground flex-1">
            <CardHeader className="p-0 mb-3">
                 <CardTitle className="text-base sm:text-lg">{name}</CardTitle>
            </CardHeader>
            <div className="flex-1">
                <CardDescription className="mb-4 text-card-foreground/80 text-sm line-clamp-3">{description}</CardDescription>
            </div>
             <div className="mt-auto pt-3">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <div key={tag} className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary/80 px-2 py-1 rounded">
                           <Tag className="h-3 w-3" />
                           <span>{tag}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </motion.div>
    )
};


const Section = ({ title, products }: { title: string, products: MarketplaceProduct[]}) => {
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    
    if (products.length === 0) return null;

    return (
    <section>
        <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter">{title}</h2>
        </div>
        
        <div className="flex overflow-x-auto space-x-6 pb-4 -mx-4 px-4 no-scrollbar">
            {products.map(product => (
                <ProductCard 
                    key={product.id} 
                    {...product} 
                    onClick={() => setSelectedProduct(product.name)}
                />
            ))}
        </div>
        {selectedProduct && (
            <JoinWaitlistDialog 
                productName={selectedProduct}
                open={!!selectedProduct}
                onOpenChange={(open) => !open && setSelectedProduct(null)}
            />
        )}
    </section>
    )
};

const allCategories = [
    { value: 'all', label: 'All Categories' },
    ...customMarketplaceCategories,
    ...industryCategories
];

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
      return marketplaceProducts.filter(product => {
          const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

          const categoryMatch = activeCategory === 'all' || 
                                product.category === activeCategory || 
                                product.industry === activeCategory;

          return searchMatch && categoryMatch;
      });
  }, [searchQuery, activeCategory]);
  
  const sections = useMemo(() => {
    if (activeCategory === 'all') {
        return customMarketplaceCategories.map(category => ({
            title: category.label,
            products: filteredProducts.filter(p => p.category === category.value)
        }));
    }
    return [{
        title: allCategories.find(c => c.value === activeCategory)?.label || 'Results',
        products: filteredProducts
    }];
  }, [filteredProducts, activeCategory]);

  const pageContext = `The marketplace page contains various sections of pre-built agents and templates. Users can filter agents by category using the dropdown or search for specific keywords.`;

  return (
    <div className="bg-background min-h-screen relative">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between">
              <div className="flex items-center gap-2 md:gap-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="p-2 bg-primary rounded-lg shadow-inner">
                        <Bot className="text-primary-foreground h-6 w-6 md:h-7 md:w-7" />
                    </div>
                </Link>
                <h1 className="text-xl md:text-2xl font-bold tracking-tighter">Marketplace</h1>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                    <Link href="/vendors">
                        <Briefcase className="h-5 w-5 mr-2" />
                        Vendors
                    </Link>
                </Button>
                <Button variant="ghost" asChild>
                    <Link href="/connect">
                        <Handshake className="h-5 w-5 mr-2" />
                        Connect
                    </Link>
                </Button>
              </div>
          </div>
      </header>

      <main className="container py-8 md:py-12">
        <section className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Discover Agentic Possibilities</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg px-4">
            Explore a rich ecosystem of pre-built agents and templates designed to accelerate your AI-powered automation journey.
          </p>
        </section>
        
        <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md py-4 mb-8 -mx-4 px-4 border-b">
            <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative md:col-span-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search for agents, tags, or descriptions..."
                        className="pl-10 h-12 text-base w-full"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                 <Select value={activeCategory} onValueChange={setActiveCategory}>
                    <SelectTrigger className="h-12 text-base">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {allCategories.map(cat => (
                            <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>

        <div className="space-y-16">
            {sections.map(section => (
                <Section key={section.title} title={section.title} products={section.products} />
            ))}
             {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-lg font-semibold">No agents found</p>
                    <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
            )}
        </div>

      </main>
       <footer className="container py-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Logon AI. All rights reserved.</p>
      </footer>
       <PageExplainerTrigger pageName="Marketplace" context={pageContext} />
       <PageExplainer />
    </div>
  );
}

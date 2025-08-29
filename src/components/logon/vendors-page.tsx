
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Bot, Building, Handshake, Network, Store, ShoppingCart } from "lucide-react";
import React from "react";
import vendorsData from "@/data/vendors.json";
import { cn } from "@/lib/utils";
import { PageExplainer } from "./page-explainer";
import { VendorRegistrationForm } from "./vendor-registration-form";
import { PageExplainerTrigger } from "./page-explainer-trigger";


const VENDOR_ICONS: Record<string, React.ElementType> = {
    Network,
    Handshake,
    Store,
    Building,
};

const VendorCard = ({ icon, title, description }: { icon: string, title: string, description: string }) => {
    const Icon = VENDOR_ICONS[icon];
    return (
    <Card className={cn(
        "relative overflow-hidden text-center flex flex-col",
        "cursor-pointer hover:bg-secondary/60 hover:border-primary hover:shadow-primary/20 transition-all duration-300",
        "bg-card/80 backdrop-blur-xl border border-border"
    )}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        
        <div className="relative z-10 flex flex-col h-full">
            <CardHeader className="items-center p-6">
                <div className="bg-primary/10 p-4 rounded-xl mb-4">
                    {Icon && <Icon className="h-10 w-10 text-primary" />}
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 px-6 pb-6">
                <CardDescription>{description}</CardDescription>
            </CardContent>
        </div>
    </Card>
    )
};

export function VendorsPage() {
    const pageContext = `The vendors and partners page describes the ecosystem around Logon AI. It lists partnership opportunities like: ${vendorsData.vendors.map(v => v.title).join(', ')}. It also includes a call-to-action to become a partner via a registration form.`;

  return (
    <div className="bg-background min-h-screen relative">
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="p-2 bg-primary rounded-lg shadow-inner">
                        <Bot className="text-primary-foreground h-7 w-7" />
                    </div> 
                </Link>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tighter">Vendors & Partners</h1>
            </div>
             <div className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                    <Link href="/marketplace">
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Marketplace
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
        <section className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Ecosystem of Innovation</h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Leverage our network of technology partners and service providers to build comprehensive AI solutions tailored to your business needs.
        </p>
        </section>
        
        <div className="grid md:grid-cols-2 gap-8 mb-24">
            {vendorsData.vendors.map(item => <VendorCard key={item.title} {...item} />)}
        </div>

        <section className="mt-24 text-center bg-card/80 backdrop-blur-xl border border-border py-12 sm:py-16 px-4 rounded-2xl shadow-lg">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-60 rounded-2xl" />
            <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tighter mb-4">Ready to Join Us?</h2>
                <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                    Become a Logon AI partner and help shape the future of agentic AI for businesses across the globe.
                </p>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg">Become a Partner</Button>
                    </DialogTrigger>
                    <VendorRegistrationForm />
                </Dialog>
            </div>
        </section>

    </main>
    <footer className="container py-8 mt-16 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Logon AI. All rights reserved.</p>
    </footer>
    
    <PageExplainerTrigger pageName="Vendors" context={pageContext} />
    <PageExplainer />
    </div>
  );
}

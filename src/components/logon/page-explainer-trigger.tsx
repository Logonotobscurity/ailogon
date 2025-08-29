
"use client";

import { useStore } from "@/hooks/use-store";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useEffect } from "react";

interface PageExplainerTriggerProps {
    pageName: string;
    context: string;
}

export function PageExplainerTrigger({ pageName, context }: PageExplainerTriggerProps) {
    const { setPageContext, explainPage, togglePageExplainer } = useStore((s) => ({
        setPageContext: s.setPageContext,
        explainPage: s.explainPage,
        togglePageExplainer: s.togglePageExplainer,
    }));
    
    // Set the context when the component mounts
    useEffect(() => {
        setPageContext(pageName);
    }, [pageName, setPageContext]);

    const handleExplain = () => {
        explainPage(context);
        togglePageExplainer(true);
    }

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <Button
                size="icon"
                className="rounded-full shadow-lg h-14 w-14"
                aria-label="Explain Page"
                onClick={handleExplain}
            >
                <Sparkles className="h-6 w-6" />
            </Button>
        </div>
    )
}

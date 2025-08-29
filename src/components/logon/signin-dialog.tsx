
"use client";

import { useStore } from '@/hooks/use-store';
import { Button } from '@/components/ui/button';
import { Bot, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
    </svg>
);


export function SignInDialog() {
    const { 
        isSignInDialogOpen, 
        toggleSignInDialog, 
        signIn, 
        isAuthReady,
        addSystemMessage
    } = useStore(s => ({
        isSignInDialogOpen: s.isSignInDialogOpen,
        toggleSignInDialog: s.toggleSignInDialog,
        signIn: s.signIn,
        isAuthReady: s.isAuthReady,
        addSystemMessage: s.addSystemMessage
    }));

    const handleSignIn = async () => {
        try {
            await signIn();
            toggleSignInDialog(false); // Close dialog on successful sign-in
        } catch (error) {
            console.error('Sign in failed:', error);
            addSystemMessage("Sign-in failed. Please check the console for details.", true);
        }
    }
    
  return (
    <Dialog open={isSignInDialogOpen} onOpenChange={toggleSignInDialog}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader className="text-center items-center">
                 <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                    <Bot className="h-10 w-10 text-primary-foreground" />
                </div>
                <DialogTitle className="text-2xl">Continue with Logon AI</DialogTitle>
                <DialogDescription>Sign in to save your conversations and unlock more features.</DialogDescription>
            </DialogHeader>
            <div className="py-4">
                 <Button
                    variant="outline"
                    className="w-full text-base h-12"
                    onClick={handleSignIn}
                    disabled={!isAuthReady}
                >
                    {isAuthReady ? (
                        <>
                            <GoogleIcon />
                            Sign in with Google
                        </>
                    ) : (
                        <Loader2 className="animate-spin" />
                    )}
                </Button>
                 <p className="mt-4 text-center text-xs text-muted-foreground px-4">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </DialogContent>
    </Dialog>
  );
}

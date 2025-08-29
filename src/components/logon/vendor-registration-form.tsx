
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { submitForm } from "@/ai/flows/submit-form";
import { Loader2 } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";


const vendorFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Please enter a valid email."),
    company: z.string().min(2, "Company name must be at least 2 characters."),
    skills: z.string().min(10, "Please describe your skills (at least 10 characters)."),
    requirements: z.string().min(10, "Please describe your requirements (at least 10 characters)."),
});


export const VendorRegistrationForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

     const form = useForm<z.infer<typeof vendorFormSchema>>({
        resolver: zodResolver(vendorFormSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            skills: "",
            requirements: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof vendorFormSchema>) => {
        setIsSubmitting(true);
        try {
            const response = await submitForm({
                formType: 'vendor',
                name: values.name,
                email: values.email,
                company: values.company,
                message: `Solution & Skills: ${values.skills}\n\nCore Needs: ${values.requirements}`,
            });

            if (response.success) {
                toast({
                    title: "Registration Submitted",
                    description: response.message,
                });
                form.reset();
                // Optionally close the dialog here if onOpenChange is passed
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
        <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
                <DialogTitle>Become a Partner</DialogTitle>
                <DialogDescription>
                    Fill out the form below and our team will get in touch with you.
                </DialogDescription>
            </DialogHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl><Input placeholder="John Doe" {...field} disabled={isSubmitting}/></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl><Input placeholder="john.doe@company.com" {...field} disabled={isSubmitting}/></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Company</FormLabel>
                                <FormControl><Input placeholder="Acme Inc." {...field} disabled={isSubmitting}/></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="skills"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Solution & Skills</FormLabel>
                                <FormControl><Textarea placeholder="Describe your company's expertise, key solutions, and what you specialize in." {...field} disabled={isSubmitting}/></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="requirements"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Core Needs</FormLabel>
                                <FormControl><Textarea placeholder="Tell us about your requirements and what you are looking for in a partnership." {...field} disabled={isSubmitting}/></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                         {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Application'}
                    </Button>
                </form>
            </Form>
        </DialogContent>
    );
};

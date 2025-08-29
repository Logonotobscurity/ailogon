'use server';
/**
 * @fileOverview A flow to handle generic form submissions.
 *
 * - submitForm - A function that handles form data.
 * - SubmitFormInput - The input type for the submitForm function.
 * - SubmitFormOutput - The return type for the submitForm function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SubmitFormInputSchema = z.object({
  formType: z.string().describe('The type of form being submitted (e.g., "vendor", "contact").'),
  name: z.string().min(2, "Name must be at least 2 characters.").max(50, "Name cannot exceed 50 characters.").trim().describe('The full name of the person submitting the form.'),
  email: z.string().email("Invalid email address.").trim().describe('The email address of the person submitting the form.'),
  company: z.string().max(50, "Company cannot exceed 50 characters.").optional().describe('The company name, if provided.'),
  message: z.string().min(10, "Message must be at least 10 characters.").max(5000, "Message cannot exceed 5000 characters.").trim().describe('The main message or content from the form.'),
  details: z.record(z.any()).optional().describe('Any additional structured data from the form.'),
});
export type SubmitFormInput = z.infer<typeof SubmitFormInputSchema>;

const SubmitFormOutputSchema = z.object({
  success: z.boolean().describe('Whether the form submission was processed successfully.'),
  message: z.string().describe('A confirmation or error message.'),
});
export type SubmitFormOutput = z.infer<typeof SubmitFormOutputSchema>;


export async function submitForm(
  input: SubmitFormInput
): Promise<SubmitFormOutput> {
  return submitFormFlow(input);

}


const submitFormFlow = ai.defineFlow(
  {
    name: 'submitFormFlow',
    inputSchema: SubmitFormInputSchema,
    outputSchema: SubmitFormOutputSchema,
  },
  async (input) => {
    // In a real application, you would add logic here to store the form data
    // in a database like Firestore, send an email, or trigger other services.
    console.log('New form submission received:', input);

    // For now, we just return a success message.
    return {
      success: true,
      message: 'Your submission has been received successfully. We will get back to you shortly.',
    };
  }
);

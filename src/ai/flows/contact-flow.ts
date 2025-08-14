
'use server';
/**
 * @fileOverview A flow for processing contact form submissions.
 * 
 * - processContactRequest - A function that handles the contact form submission.
 * - ContactRequestSchema - The Zod schema for the contact form input.
 * - ContactRequest - The TypeScript type for the contact form input.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const ContactRequestSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person.'),
  phone: z.string().describe('The phone number of the person.'),
  age: z.number().describe('The age of the person.'),
  gender: z.enum(['male', 'female']).describe('The gender of the person.'),
  date: z.string().describe('The date provided in the form.'),
  message: z.string().describe('The message content.'),
});

export type ContactRequest = z.infer<typeof ContactRequestSchema>;

export async function processContactRequest(input: ContactRequest): Promise<void> {
  await contactFlow(input);
}

const contactFlow = ai.defineFlow(
  {
    name: 'contactFlow',
    inputSchema: ContactRequestSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    // Save the submission to Firestore
    await addDoc(collection(db, 'contactSubmissions'), {
      ...input,
      submittedAt: new Date(),
    });

    // In a real-world scenario, you would add an email-sending service here.
    // For example, using a service like Resend or SendGrid:
    //
    // import { Resend } from 'resend';
    // const resend = new Resend('YOUR_API_KEY');
    //
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'your-client@gmail.com',
    //   subject: `New Message from ${input.name}`,
    //   html: `<p>Name: ${input.name}</p>
    //          <p>Email: ${input.email}</p>
    //          <p>Phone: ${input.phone}</p>
    //          <p>Age: ${input.age}</p>
    //          <p>Gender: ${input.gender}</p>
    //          <p>Date: ${input.date}</p>
    //          <p>Message: ${input.message}</p>`,
    // });
  }
);

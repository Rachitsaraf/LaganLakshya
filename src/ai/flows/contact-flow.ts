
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

    // To send emails, you need to integrate an email service.
    // Below is an example using Resend.
    // 1. Sign up for a service like Resend, SendGrid, or Nodemailer.
    // 2. Get your API key and add it to your environment variables (e.g., in a .env.local file).
    // 3. Install the necessary package (e.g., `npm install resend`).
    // 4. Uncomment the code below and fill in the details.

    /*
    import { Resend } from 'resend';

    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'onboarding@resend.dev', // This should be a domain you own
      // VVVVVV  REPLACE THIS WITH YOUR CLIENT'S EMAIL ADDRESS VVVVVV
      to: 'your-client@example.com', 
      subject: `New Message from ${input.name}`,
      html: `<p>You have a new contact form submission:</p>
             <ul>
               <li><strong>Name:</strong> ${input.name}</li>
               <li><strong>Email:</strong> ${input.email}</li>
               <li><strong>Phone:</strong> ${input.phone}</li>
               <li><strong>Age:</strong> ${input.age}</li>
               <li><strong>Gender:</strong> ${input.gender}</li>
               <li><strong>Date:</strong> ${input.date}</li>
               <li><strong>Message:</strong> ${input.message}</li>
             </ul>`,
    });
    */
  }
);

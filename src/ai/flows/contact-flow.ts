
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
import nodemailer from 'nodemailer';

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

async function sendEmailNotification(input: ContactRequest) {
    const { NODEMAILER_HOST, NODEMAILER_PORT, NODEMAILER_EMAIL, NODEMAILER_PASSWORD, CLIENT_EMAIL } = process.env;

    if (!NODEMAILER_HOST || !NODEMAILER_PORT || !NODEMAILER_EMAIL || !NODEMAILER_PASSWORD || !CLIENT_EMAIL) {
        console.error("Email environment variables are not fully set. Skipping email notification.");
        return;
    }

    const transporter = nodemailer.createTransport({
        host: NODEMAILER_HOST,
        port: parseInt(NODEMAILER_PORT, 10),
        secure: parseInt(NODEMAILER_PORT, 10) === 465, // true for 465, false for other ports
        auth: {
            user: NODEMAILER_EMAIL,
            pass: NODEMAILER_PASSWORD,
        },
    });

    const mailOptions = {
        from: `"LaganLakshya Website" <${NODEMAILER_EMAIL}>`,
        to: CLIENT_EMAIL,
        subject: `New Contact Form Submission from ${input.name}`,
        html: `
            <h1>New Contact Form Submission</h1>
            <p>You have received a new message from your website's contact form.</p>
            <h2>Submission Details:</h2>
            <ul>
                <li><strong>Name:</strong> ${input.name}</li>
                <li><strong>Email:</strong> ${input.email}</li>
                <li><strong>Phone:</strong> ${input.phone}</li>
                <li><strong>Age:</strong> ${input.age}</li>
                <li><strong>Gender:</strong> ${input.gender}</li>
                <li><strong>Date:</strong> ${new Date(input.date).toLocaleDateString()}</li>
            </ul>
            <h2>Message:</h2>
            <p>${input.message}</p>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
        // This error will be logged on the server but won't block the user response.
    }
}


export async function processContactRequest(input: ContactRequest): Promise<{success: boolean, message?: string}> {
  try {
    // Primary action: Save the submission to Firestore
    await addDoc(collection(db, 'contactSubmissions'), {
      ...input,
      submittedAt: new Date(),
    });

    // Secondary action: Send email notification without waiting for it to complete
    sendEmailNotification(input);

    return { success: true };

  } catch (error) {
    console.error('Error saving to Firestore:', error);
    return { success: false, message: 'Failed to save submission.' };
  }
}

const contactFlow = ai.defineFlow(
  {
    name: 'contactFlow',
    inputSchema: ContactRequestSchema,
    outputSchema: z.object({ success: z.boolean(), message: z.string().optional() }),
  },
  async (input) => {
    return processContactRequest(input);
  }
);

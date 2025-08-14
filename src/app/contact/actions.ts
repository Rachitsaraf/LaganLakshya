
'use server';

import { z } from 'zod';
import { processContactRequest } from '@/ai/flows/contact-flow';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Contact number must be at least 10 digits.'),
  age: z.coerce.number().min(1, 'Age must be a positive number.'),
  gender: z.enum(['male', 'female']),
  date: z.string(),
  message: z.string(),
});

export async function submitContactForm(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    age: formData.get('age'),
    gender: formData.get('gender'),
    date: formData.get('date'),
    message: formData.get('message'),
  };

  const validationResult = contactFormSchema.safeParse(data);

  if (!validationResult.success) {
    return {
      success: false,
      errors: validationResult.error.flatten().fieldErrors,
    };
  }

  try {
    // Call the Genkit flow. We don't need to await this
    // as the flow will run in the background.
    // The user gets an immediate success response.
    const result = await processContactRequest(validationResult.data);
    
    if (result.success) {
      return { success: true };
    } else {
      return { success: false, error: result.message || 'An unexpected error occurred.' };
    }

  } catch (error) {
    console.error('Error submitting form:', error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}

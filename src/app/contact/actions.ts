'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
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
    // Here you would typically save the data to Firestore.
    // Example:
    // import { db } from '@/lib/firebase'; // Assuming you have firebase configured
    // await addDoc(collection(db, 'contactSubmissions'), {
    //   ...validationResult.data,
    //   submittedAt: new Date(),
    // });
    console.log('Form data submitted:', validationResult.data);
    
    return { success: true };
  } catch (error) {
    console.error('Error submitting form:', error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}

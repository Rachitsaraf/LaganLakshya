'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Contact number must be at least 10 digits.'),
  age: z.coerce.number().min(1, 'Age must be a positive number.'),
  gender: z.enum(['male', 'female']),
  date: z.string(),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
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

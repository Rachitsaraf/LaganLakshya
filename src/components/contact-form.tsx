'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/language-provider';
import { contactContent } from '@/lib/content';
import { submitContactForm } from '@/app/contact/actions';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';

export function ContactForm() {
  const { language } = useLanguage();
  const content = contactContent[language].form;
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const formSchema = z.object({
    name: z.string().min(2, {
      message: language === 'hi' ? 'नाम कम से कम 2 अक्षरों का होना चाहिए।' : 'Name must be at least 2 characters.',
    }),
    email: z.string().email({
      message: language === 'hi' ? 'अमान्य ईमेल पता।' : 'Invalid email address.',
    }),
    message: z.string().min(10, {
      message: language === 'hi' ? 'संदेश कम से कम 10 अक्षरों का होना चाहिए।' : 'Message must be at least 10 characters.',
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('email', values.email);
    formData.append('message', values.message);

    startTransition(async () => {
      const result = await submitContactForm(formData);
      if (result.success) {
        toast({
          title: "Success!",
          description: content.success,
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: content.error,
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.name}</FormLabel>
              <FormControl>
                <Input placeholder={content.name} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.email}</FormLabel>
              <FormControl>
                <Input placeholder={content.email} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{content.message}</FormLabel>
              <FormControl>
                <Textarea placeholder={content.message} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? 'Sending...' : content.submit}
        </Button>
      </form>
    </Form>
  );
}

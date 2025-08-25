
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
import { useTransition, useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { Calendar } from './ui/calendar';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

export function ContactForm() {
  const { language } = useLanguage();
  const content = contactContent[language].form;
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const formSchema = z.object({
    name: z.string().min(2, {
      message: language === 'hi' ? 'नाम कम से कम 2 अक्षरों का होना चाहिए।' : 'Name must be at least 2 characters.',
    }),
    email: z.string().email({
      message: language === 'hi' ? 'अमान्य ईमेल पता।' : 'Invalid email address.',
    }),
    phone: z.string().min(10, {
        message: language === 'hi' ? 'संपर्क नंबर कम से कम 10 अंकों का होना चाहिए।' : 'Contact number must be at least 10 digits.',
    }),
    age: z.coerce.number().min(1, {
        message: language === 'hi' ? 'आयु एक सकारात्मक संख्या होनी चाहिए।' : 'Age must be a positive number.',
    }),
    gender: z.enum(['male', 'female'], {
        required_error: language === 'hi' ? 'कृपया लिंग चुनें।' : 'Please select a gender.',
    }),
    date: z.date({
        required_error: language === 'hi' ? 'एक तारीख की आवश्यकता है।' : 'A date is required.',
    }),
    message: z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      age: 0,
      date: undefined,
      gender: undefined,
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('email', values.email);
    formData.append('phone', values.phone);
    formData.append('age', values.age.toString());
    formData.append('gender', values.gender);
    formData.append('date', values.date.toISOString());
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>{content.phone}</FormLabel>
                    <FormControl>
                    <Input placeholder={content.phone} {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>{content.age}</FormLabel>
                    <FormControl>
                    <Input type="number" placeholder={content.age} {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem className="flex flex-col">
                    <FormLabel>{content.date}</FormLabel>
                    <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                        <PopoverTrigger asChild>
                        <FormControl>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                            >
                            {field.value ? (
                                format(field.value, "PPP")
                            ) : (
                                <span>{content.pickDate}</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                        </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={(date) => {
                                field.onChange(date);
                                setIsDatePickerOpen(false);
                            }}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>{content.gender}</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex items-center space-x-4 pt-2"
                            >
                            <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="male" />
                                </FormControl>
                                <FormLabel className="font-normal">{content.male}</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="female" />
                                </FormControl>
                                <FormLabel className="font-normal">{content.female}</FormLabel>
                            </FormItem>
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
            )}
            />
        </div>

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

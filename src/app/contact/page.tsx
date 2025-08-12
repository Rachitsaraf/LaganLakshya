'use client';

import { useLanguage } from '@/contexts/language-provider';
import { contactContent } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from 'next/image';

export default function ContactPage() {
  const { language } = useLanguage();
  const content = contactContent[language];

  return (
    <div className="container mx-auto max-w-6xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl">
          {content.title}
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
          {content.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>{content.form.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <ContactForm />
                </CardContent>
            </Card>
        </div>

        <div className="space-y-8">
            <Card>
                <CardContent className="pt-6">
                    <Image 
                        src="https://placehold.co/600x400.png"
                        alt="Contact us"
                        data-ai-hint="map location"
                        width={600}
                        height={400}
                        className="rounded-lg w-full"
                    />
                </CardContent>
            </Card>
            <Card>
                <CardContent className="pt-6 space-y-4">
                    <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{content.address.title}</h3>
                            <p className="text-muted-foreground">{content.address.line1}<br/>{content.address.line2}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{content.phone.title}</h3>
                            <p className="text-muted-foreground">{content.phone.number}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{content.email.title}</h3>
                            <p className="text-muted-foreground">{content.email.address}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

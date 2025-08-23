
'use client';

import { useLanguage } from '@/contexts/language-provider';
import { donateContent } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function DonatePage() {
  const { language } = useLanguage();
  const content = donateContent[language];

  return (
    <motion.div
      className="container mx-auto max-w-2xl py-12 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center text-center">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Heart className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-extrabold tracking-tight font-headline text-primary sm:text-4xl">
              {content.title}
            </CardTitle>
            <CardDescription className="mt-2 text-lg text-muted-foreground">
              {content.subtitle}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-6">
            <div className="w-full max-w-xs p-4 border-2 border-dashed rounded-lg border-primary/50">
              <Image
                src="/qr-code.jpg"
                alt="Donation QR Code"
                width={400}
                height={400}
                className="rounded-md"
              />
            </div>
            <div className="text-center">
              <p className="font-semibold text-xl">{content.merchantName.title}</p>
              <p className="text-lg text-muted-foreground">{content.merchantName.name}</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-xl">{content.mobileNumber.title}</p>
              <p className="text-lg text-muted-foreground">{content.mobileNumber.number}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

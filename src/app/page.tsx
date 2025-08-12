'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen, HeartHandshake, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/language-provider';
import { homeContent, commonContent } from '@/lib/content';
import Image from 'next/image';

export default function Home() {
  const { language } = useLanguage();
  const content = homeContent[language];
  const common = commonContent[language];

  const features = [
    {
      icon: <HeartHandshake className="h-10 w-10 text-primary" />,
      title: content.feature1.title,
      description: content.feature1.description,
    },
    {
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      title: content.feature2.title,
      description: content.feature2.description,
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: content.feature3.title,
      description: content.feature3.description,
    },
  ];

  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-card py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 text-center md:grid-cols-2 md:text-left">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl font-headline">
              {content.hero.title}
            </h1>
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
              {content.hero.subtitle}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="/about">
                  {common.learnMore} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">{common.contactUs}</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://placehold.co/600x400.png"
              alt="Community working together"
              data-ai-hint="community social work"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              {content.features.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              {content.features.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

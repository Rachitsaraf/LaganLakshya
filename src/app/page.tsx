'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen, HeartHandshake, Users, Mail, MapPin, Phone, Target, Rocket, Goal, BadgeCheck, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/language-provider';
import { homeContent, commonContent, aboutContent, contactContent } from '@/lib/content';
import Image from 'next/image';
import { ContactForm } from '@/components/contact-form';

const InfoCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        {icon}
        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
);

export default function Home() {
  const { language } = useLanguage();
  const home = homeContent[language];
  const common = commonContent[language];
  const about = aboutContent[language];
  const contact = contactContent[language];

  const features = [
    {
      icon: <HeartHandshake className="h-10 w-10 text-primary" />,
      title: home.feature1.title,
      description: home.feature1.description,
    },
    {
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      title: home.feature2.title,
      description: home.feature2.description,
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: home.feature3.title,
      description: home.feature3.description,
    },
  ];

  return (
    <div className="flex flex-col items-center">
      <section id="home" className="w-full bg-card py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 text-center md:grid-cols-2 md:text-left">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl font-headline">
              {home.hero.title}
            </h1>
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
              {home.hero.subtitle}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#about">
                  {common.learnMore} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#contact">{common.contactUs}</Link>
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
              {home.features.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              {home.features.subtitle}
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
      
      <section id="about" className="w-full bg-card py-16 md:py-24">
        <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl">
                {about.title}
                </h1>
            </div>

            <div className="space-y-8">
                <InfoCard icon={<Target className="h-8 w-8 text-primary" />} title={about.establishment.title}>
                <p className="text-lg text-muted-foreground">{about.establishment.content}</p>
                </InfoCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InfoCard icon={<Rocket className="h-8 w-8 text-primary" />} title={about.mission.title}>
                    <p className="text-lg text-muted-foreground">{about.mission.content}</p>
                </InfoCard>
                
                <InfoCard icon={<Goal className="h-8 w-8 text-primary" />} title={about.vision.title}>
                    <p className="text-lg text-muted-foreground">{about.vision.content}</p>
                </InfoCard>
                </div>

                <InfoCard icon={<BadgeCheck className="h-8 w-8 text-primary" />} title={about.objectives.title}>
                <ul className="space-y-2 text-lg text-muted-foreground list-disc pl-5">
                    {about.objectives.items.map((item, index) => (
                    <li key={index}>{item}</li>
                    ))}
                </ul>
                </InfoCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InfoCard icon={<Shield className="h-8 w-8 text-green-500" />} title={about.strengths.title}>
                        <p className="text-lg text-muted-foreground">{about.strengths.content}</p>
                    </InfoCard>

                    <InfoCard icon={<Shield className="h-8 w-8 text-red-500" />} title={about.challenges.title}>
                        <p className="text-lg text-muted-foreground">{about.challenges.content}</p>
                    </InfoCard>
                </div>
            </div>
        </div>
      </section>

      <section id="contact" className="w-full py-16 md:py-24">
        <div className="container mx-auto max-w-6xl py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl">
                {contact.title}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                {contact.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>{contact.form.title}</CardTitle>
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
                                    <h3 className="font-semibold">{contact.address.title}</h3>
                                    <p className="text-muted-foreground">{contact.address.line1}<br/>{contact.address.line2}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-semibold">{contact.phone.title}</h3>
                                    <p className="text-muted-foreground">{contact.phone.number}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-semibold">{contact.email.title}</h3>
                                    <p className="text-muted-foreground">{contact.email.address}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}

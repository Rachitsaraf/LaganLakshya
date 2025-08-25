
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, BookOpen, HeartHandshake, Users, Mail, MapPin, Phone, Rocket, BadgeCheck, Shield, Building, Handshake, Heart, HeartPulse } from 'lucide-react';
import { useLanguage } from '@/contexts/language-provider';
import { homeContent, commonContent, aboutContent, contactContent, faqContent, donateContent, teamContent } from '@/lib/content';
import Image from 'next/image';
import { ContactForm } from '@/components/contact-form';
import { motion } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';

const InfoCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <Card className="bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-primary/20 transition-shadow duration-300 h-full">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        {icon}
        <CardTitle className="font-headline text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
);

const Section = ({ id, children, className }: { id: string, children: React.ReactNode, className?: string }) => (
  <motion.section
    id={id}
    className={`w-full py-12 md:py-16 scroll-mt-20 ${className}`}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </motion.section>
);


export default function Home() {
  const { language } = useLanguage();
  const home = homeContent[language];
  const common = commonContent[language];
  const about = aboutContent[language];
  const contact = contactContent[language];
  const faq = faqContent[language];
  const donate = donateContent[language];
  const team = teamContent[language];


  const features = [
    {
      icon: <HeartHandshake className="h-12 w-12 text-primary" />,
      title: home.feature1.title,
      description: home.feature1.description,
    },
    {
      icon: <BookOpen className="h-12 w-12 text-primary" />,
      title: home.feature2.title,
      description: home.feature2.description,
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: home.feature3.title,
      description: home.feature3.description,
    },
    {
      icon: <HeartPulse className="h-12 w-12 text-primary" />,
      title: home.feature4.title,
      description: home.feature4.description,
    },
  ];

  const partners = [
    { name: 'ICICI Bank', logoUrl: '/logos/icici-bank.jpg', hint: 'ICICI Bank logo' },
    { name: 'HDFC Bank', logoUrl: '/logos/hdfc-bank.jpg', hint: 'HDFC Bank logo' },
    { name: 'YES Bank', logoUrl: '/logos/yes-bank.jpg', hint: 'YES Bank logo' },
    { name: 'LIC', logoUrl: '/logos/lic.jpg', hint: 'LIC logo' },
    { name: 'DAY-NULM', logoUrl: '/logos/day-nulm.jpg', hint: 'DAY-NULM logo' },
    { name: 'New Partner', logoUrl: '/logos/new-partner-logo.jpg', hint: 'partner logo' },
  ];

  return (
    <div className="flex flex-col items-center">
      <Section id="home" className="!p-0 !scroll-mt-0">
        <div className="relative h-[60vh] min-h-[400px] w-full">
            <Image
              key="v4"
              src="/hero/hero-image.jpg?v=4"
              alt="Lagan Lakshya organization members group photo with community members"
              data-ai-hint="community social work"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="container absolute inset-0 mx-auto flex flex-col items-center justify-center text-center">
              <motion.div
                  className="space-y-6 text-white"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
              >
                  <motion.h1 
                      className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0.2 }}
                  >
                      {home.hero.title}
                  </motion.h1>
                  <p className="max-w-[700px] text-lg text-gray-200 md:text-xl">
                      {home.hero.subtitle}
                  </p>
                  <div className="flex flex-col gap-4 sm:flex-row justify-center">
                      <Button asChild size="lg" className="text-lg">
                          <Link href="#about">
                              {common.learnMore} <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                      </Button>
                      <Button asChild size="lg" variant="secondary" className="text-lg">
                          <Link href="#contact">{common.contactUs}</Link>
                      </Button>
                  </div>
              </motion.div>
            </div>
        </div>
      </Section>

      <Section id="features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-center text-primary">
              {home.features.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
              {home.features.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="flex flex-col items-center text-center p-6 h-full transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10">
                  <CardHeader>
                    {feature.icon}
                    <CardTitle className="mt-5 text-2xl font-semibold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-card-foreground text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
      <Separator />

      <Section id="campaigns" className="bg-card/50">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-center text-primary">
              {home.campaigns.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
              {home.campaigns.subtitle}
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
          >
            <CarouselContent>
              {home.campaigns.items.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-[4/3] items-center justify-center p-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          data-ai-hint="social campaign event"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Section>
      <Separator />
      
      <Section id="group-visits" className="bg-background">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-center text-primary">
              {home.groupVisits.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
              {home.groupVisits.subtitle}
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
          >
            <CarouselContent>
              {home.groupVisits.items.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-[4/3] items-center justify-center p-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          data-ai-hint="community group visit"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Section>
      <Separator />

      <Section id="team" className="bg-card/50">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-center text-primary">
              {team.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
              {team.description}
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
          >
            <CarouselContent>
              {team.members.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-[4/3] items-center justify-center p-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          data-ai-hint="team member portrait"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Section>
      <Separator />

      <Section id="partners">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-center text-primary">
              {home.partners.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
              {home.partners.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="relative h-16 w-32 transition-all duration-300">
                  <Image
                    src={partner.logoUrl}
                    alt={`${partner.name} logo`}
                    data-ai-hint={partner.hint}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
      <Separator />

      <Section id="about" className="bg-card/50">
        <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl text-center">
              {about.title}
            </h1>
          </div>
      
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl md:text-3xl font-semibold text-center">{about.establishment.title}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className="space-y-4">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-2">
                      <Building className="h-6 w-6"/>
                      {about.establishment.society.title}
                    </h3>
                    <p className="text-lg text-card-foreground">{about.establishment.society.content}</p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-bold text-xl text-primary flex items-center gap-2">
                      <Handshake className="h-6 w-6"/>
                      {about.establishment.saksh.title}
                    </h3>
                    <p className="text-lg text-card-foreground">{about.establishment.saksh.content}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
      
            <div className="grid grid-cols-1 md:grid-cols-1 gap-10 justify-center">
               <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="md:col-span-1"
              >
                <InfoCard icon={<Rocket className="h-8 w-8 text-primary" />} title={about.mission.title}>
                  <p className="text-lg text-card-foreground">{about.mission.content}</p>
                </InfoCard>
              </motion.div>
            </div>
      
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <InfoCard icon={<BadgeCheck className="h-8 w-8 text-primary" />} title={about.objectives.title}>
                <ul className="space-y-3 text-lg text-card-foreground list-disc pl-5">
                  {about.objectives.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </InfoCard>
            </motion.div>
      
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <InfoCard icon={<Shield className="h-8 w-8 text-green-500" />} title={about.strengths.title}>
                  <p className="text-lg text-card-foreground">{about.strengths.content}</p>
                </InfoCard>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <InfoCard icon={<Shield className="h-8 w-8 text-red-500" />} title={about.challenges.title}>
                  <p className="text-lg text-card-foreground">{about.challenges.content}</p>
                </InfoCard>
              </motion.div>
            </div>
          </div>
        </div>
      </Section>
      <Separator />

      <Section id="donate">
        <div className="container mx-auto px-4 flex flex-col items-center">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl text-center">
                  {donate.title}
                </h1>
            </div>
            <Card className="w-full max-w-md shadow-xl">
              <CardHeader className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-3xl font-extrabold tracking-tight font-headline text-primary sm:text-4xl">
                  {donate.title}
                </CardTitle>
                <CardDescription className="mt-2 text-lg text-muted-foreground">
                  {donate.subtitle}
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
                  <p className="font-semibold text-xl">{donate.merchantName.title}</p>
                  <p className="text-lg text-muted-foreground">{donate.merchantName.name}</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-xl">{donate.mobileNumber.title}</p>
                  <p className="text-lg text-muted-foreground">{donate.mobileNumber.number}</p>
                </div>
              </CardContent>
            </Card>
        </div>
      </Section>
      <Separator />

      <Section id="contact" className="bg-card/50">
        <div className="container mx-auto max-w-6xl py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl text-center">
                  {contact.title}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                  {contact.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
                <div className="space-y-8 md:col-span-3">
                    <Card className="p-6 shadow-lg">
                        <CardHeader className="p-0 pb-4">
                            <CardTitle className="text-2xl font-semibold">{contact.form.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ContactForm />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8 flex flex-col md:col-span-2 h-full">
                    <div className="flex-grow h-full">
                        <Image 
                            src="/contact/contact-image.jpg"
                            alt="Contact us"
                            data-ai-hint="map location"
                            width={600}
                            height={600}
                            className="rounded-lg w-full h-full object-cover"
                        />
                    </div>
                    <Card className="shadow-lg">
                        <CardContent className="p-6 space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="h-7 w-7 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-lg">{contact.address.title}</h3>
                                    <p className="text-muted-foreground text-base">{contact.address.line1}<br/>{contact.address.line2}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="h-7 w-7 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-lg">{contact.phone.title}</h3>
                                    <p className="text-muted-foreground text-base">{contact.phone.number}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="h-7 w-7 text-primary mt-1 flex-shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-lg">{contact.email.title}</h3>
                                    <p className="text-muted-foreground text-base">{contact.email.address}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      </Section>
      <Separator />
      
      <Section id="faq">
        <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl text-center">
                    {faq.title}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                    {faq.subtitle}
                </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
                {faq.questions.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-lg text-left font-bold text-foreground">{`${index + 1}. ${item.question}`}</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pl-6">
                            {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </Section>
    </div>
  );
}

    
    

    

    

    

'use client';

import { useLanguage } from '@/contexts/language-provider';
import { aboutContent } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BadgeCheck, Goal, Rocket, Shield, Target } from 'lucide-react';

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

export default function AboutPage() {
  const { language } = useLanguage();
  const content = aboutContent[language];

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl">
          {content.title}
        </h1>
      </div>

      <div className="space-y-8">
        <InfoCard icon={<Target className="h-8 w-8 text-primary" />} title={content.establishment.title}>
          <p className="text-lg text-muted-foreground">{content.establishment.content}</p>
        </InfoCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <InfoCard icon={<Rocket className="h-8 w-8 text-primary" />} title={content.mission.title}>
            <p className="text-lg text-muted-foreground">{content.mission.content}</p>
          </InfoCard>
          
          <InfoCard icon={<Goal className="h-8 w-8 text-primary" />} title={content.vision.title}>
            <p className="text-lg text-muted-foreground">{content.vision.content}</p>
          </InfoCard>
        </div>

        <InfoCard icon={<BadgeCheck className="h-8 w-8 text-primary" />} title={content.objectives.title}>
          <ul className="space-y-2 text-lg text-muted-foreground list-disc pl-5">
            {content.objectives.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </InfoCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InfoCard icon={<Shield className="h-8 w-8 text-green-500" />} title={content.strengths.title}>
                <p className="text-lg text-muted-foreground">{content.strengths.content}</p>
            </InfoCard>

            <InfoCard icon={<Shield className="h-8 w-8 text-red-500" />} title={content.challenges.title}>
                <p className="text-lg text-muted-foreground">{content.challenges.content}</p>
            </InfoCard>
        </div>
      </div>
    </div>
  );
}

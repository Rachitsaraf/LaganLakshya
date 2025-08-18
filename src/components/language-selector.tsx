
'use client';

import { useLanguage } from '@/contexts/language-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Languages } from 'lucide-react';

export function LanguageSelector() {
  const { setLanguage } = useLanguage();

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Card className="w-[90vw] max-w-md">
        <CardHeader className="items-center text-center">
            <Languages className="h-12 w-12 text-primary mb-2" />
            <CardTitle className="text-2xl">Choose Your Language</CardTitle>
            <CardDescription>कृपया अपनी भाषा चुनें</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button size="lg" onClick={() => setLanguage('en')}>
            Continue in English
          </Button>
          <Button size="lg" onClick={() => setLanguage('hi')}>
            हिंदी में जारी रखें
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

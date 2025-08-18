
'use client';

import { useLanguage } from '@/contexts/language-provider';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';

export function LanguageSelector() {
  const { setLanguage } = useLanguage();

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-[90vw] max-w-md rounded-lg border bg-background/80 p-6 text-foreground shadow-lg">
        <div className="flex flex-col items-center text-center">
            <Languages className="h-12 w-12 text-primary mb-2" />
            <h2 className="text-2xl font-bold">Choose Your Language</h2>
            <p className="text-muted-foreground">कृपया अपनी भाषा चुनें</p>
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <Button size="lg" onClick={() => setLanguage('en')}>
            Continue in English
          </Button>
          <Button size="lg" onClick={() => setLanguage('hi')}>
            हिंदी में जारी रखें
          </Button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Languages } from 'lucide-react';
import { useLanguage } from '@/contexts/language-provider';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { toggleLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      aria-label="Toggle language"
    >
      <Languages className="h-6 w-6" />
      <span className="sr-only">Toggle language</span>
    </Button>
  );
}

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { translateHindiToEnglish } from '@/ai/flows/translate-hindi-to-english';
import { useLanguage } from '@/contexts/language-provider';
import { translatorContent } from '@/lib/content';
import { ArrowDown } from 'lucide-react';

export function TranslatorClient() {
  const [hindiText, setHindiText] = useState('');
  const [englishText, setEnglishText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { language } = useLanguage();
  const content = translatorContent[language];

  const handleTranslation = async () => {
    if (!hindiText.trim()) return;

    setIsLoading(true);
    setError(null);
    setEnglishText('');

    try {
      const result = await translateHindiToEnglish({ hindiText });
      if (result.englishTranslation) {
        setEnglishText(result.englishTranslation);
      } else {
        setError('Translation failed to produce a result.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred during translation.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{content.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid w-full gap-2">
          <Label htmlFor="hindi-input">{content.hindiInputLabel}</Label>
          <Textarea
            id="hindi-input"
            placeholder="यहाँ हिंदी टेक्स्ट टाइप या पेस्ट करें..."
            value={hindiText}
            onChange={(e) => setHindiText(e.target.value)}
            rows={6}
            className="text-lg"
          />
        </div>
        <div className="flex justify-center">
            <ArrowDown className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="grid w-full gap-2">
          <Label htmlFor="english-output">{content.englishOutputLabel}</Label>
          <Textarea
            id="english-output"
            placeholder={isLoading ? content.translating : "Translation will appear here..."}
            value={englishText}
            readOnly
            rows={6}
            className="text-lg bg-muted/50"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
      <CardFooter>
        <Button onClick={handleTranslation} disabled={isLoading || !hindiText.trim()} className="w-full">
          {isLoading ? content.translating : content.translateButton}
        </Button>
      </CardFooter>
    </Card>
  );
}

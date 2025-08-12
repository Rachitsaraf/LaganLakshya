'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { summarizeText } from '@/ai/flows/summarize-text';
import { useLanguage } from '@/contexts/language-provider';
import { summarizerContent } from '@/lib/content';
import { ArrowDown } from 'lucide-react';

export function SummarizerClient() {
  const [textToSummarize, setTextToSummarize] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { language } = useLanguage();
  const content = summarizerContent[language];

  const handleSummarization = async () => {
    if (!textToSummarize.trim()) return;

    setIsLoading(true);
    setError(null);
    setSummary('');

    try {
      const result = await summarizeText({ textToSummarize });
      if (result.summary) {
        setSummary(result.summary);
      } else {
        setError('Summarization failed to produce a result.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred during summarization.');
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
          <Label htmlFor="text-input">{content.inputLabel}</Label>
          <Textarea
            id="text-input"
            placeholder={content.placeholder}
            value={textToSummarize}
            onChange={(e) => setTextToSummarize(e.target.value)}
            rows={8}
            className="text-lg"
          />
        </div>
        <div className="flex justify-center">
            <ArrowDown className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="grid w-full gap-2">
          <Label htmlFor="summary-output">{content.outputLabel}</Label>
          <Textarea
            id="summary-output"
            placeholder={isLoading ? content.summarizing : "Summary will appear here..."}
            value={summary}
            readOnly
            rows={8}
            className="text-lg bg-muted/50"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
      <CardFooter>
        <Button onClick={handleSummarization} disabled={isLoading || !textToSummarize.trim()} className="w-full">
          {isLoading ? content.summarizing : content.summarizeButton}
        </Button>
      </CardFooter>
    </Card>
  );
}

'use client';
import { useLanguage } from '@/contexts/language-provider';
import { commonContent } from '@/lib/content';

export default function Footer() {
  const { language } = useLanguage();
  const content = commonContent[language];

  return (
    <footer className="border-t">
      <div className="container mx-auto py-6 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {content.appName}. {content.rightsReserved}.
        </p>
      </div>
    </footer>
  );
}

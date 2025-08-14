
'use client';
import { useLanguage } from '@/contexts/language-provider';
import { commonContent } from '@/lib/content';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const { language } = useLanguage();
  const content = commonContent[language];

  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center gap-4 py-8">
        <Link href="/" className="flex items-center space-x-3">
            <Image src="/icon.jpg" alt="LaganLakshya Logo" width={50} height={50} className="h-12 w-12 rounded-md" />
            <span className="font-bold text-xl">
            {content.appName}
            </span>
        </Link>
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {content.appName}. {content.rightsReserved}.
        </p>
      </div>
    </footer>
  );
}

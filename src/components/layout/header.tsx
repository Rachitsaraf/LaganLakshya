
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageToggle } from '@/components/language-toggle';
import { useLanguage } from '@/contexts/language-provider';
import { commonContent } from '@/lib/content';
import { useState } from 'react';
import Image from 'next/image';

export default function Header() {
  const { language } = useLanguage();
  const content = commonContent[language];
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const navItems = [
    { href: '#home', label: content.nav.home },
    { href: '#about', label: content.nav.about },
    { href: '#campaigns', label: content.nav.campaigns },
    { href: '#donate', label: content.nav.donate },
    { href: '#contact', label: content.nav.contact },
    { href: '#faq', label: content.nav.faq },
  ];

  const closeSheet = () => setIsSheetOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 max-w-screen-2xl items-center">
        <div className="flex-1 flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-3">
              <Image src="/icon.jpg" alt="LaganLakshya Logo" width={50} height={50} className="h-12 w-12 rounded-md" />
              <span className="font-bold text-xl sm:inline-block">
                {content.appName}
              </span>
            </Link>
        </div>
        <nav className="hidden gap-6 text-lg font-medium md:flex flex-1 justify-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-bold text-foreground/80 transition-colors hover:text-primary whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <LanguageToggle />
          <ThemeToggle />
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col p-6">
                <Link href="/" className="mb-8 flex items-center space-x-3" onClick={closeSheet}>
                  <Image src="/icon.jpg" alt="LaganLakshya Logo" width={40} height={40} className="h-10 w-10 rounded-md" />
                  <span className="font-bold text-xl">{content.appName}</span>
                </Link>
                <nav className="flex flex-col gap-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeSheet}
                      className="text-xl font-bold text-foreground/80 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}


'use client';

import { useLanguage } from "@/contexts/language-provider";
import { LanguageSelector } from "./language-selector";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const { languageSelected } = useLanguage();

    return (
        <div className="relative flex min-h-dvh flex-col bg-background">
            {!languageSelected && <LanguageSelector />}
            {children}
        </div>
    );
}

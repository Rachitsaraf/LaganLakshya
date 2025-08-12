'use client';
import { useLanguage } from "@/contexts/language-provider";
import { summarizerContent } from "@/lib/content";
import { SummarizerClient } from "./summarizer-client";

export default function SummarizerPage() {
    const { language } = useLanguage();
    const content = summarizerContent[language];

    return (
        <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary sm:text-5xl md:text-6xl">
                    {content.title}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                    {content.subtitle}
                </p>
            </div>
            <SummarizerClient />
        </div>
    );
}

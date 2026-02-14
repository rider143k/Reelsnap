import React from "react";

interface SEOContentProps {
    title: string;
    content: React.ReactNode;
}

export function SEOContent({ title, content }: SEOContentProps) {
    return (
        <article className="prose prose-gray max-w-4xl dark:prose-invert mt-12 mb-8 px-4 text-left w-full">
            <h2 className="text-2xl font-bold md:text-3xl mb-6 text-center">{title}</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
                {content}
            </div>
        </article>
    );
}

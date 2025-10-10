/**
 * Utility functions for text processing
 */

import { convert } from 'html-to-text';

/**
 * Strip HTML tags from content and count words
 * Works with TipTap HTML content
 * Uses html-to-text library for robust HTML parsing
 */
export function countWordsFromHtml(html: string): number {
    if (!html || html.trim() === '') return 0;
    
    // Convert HTML to plain text
    const text = convert(html, {
        wordwrap: false,
        preserveNewlines: false,
        selectors: [
            { selector: 'a', options: { ignoreHref: true } },
            { selector: 'img', format: 'skip' },
        ]
    });
    
    // Split by whitespace and filter out empty strings
    const words = text.split(/\s+/).filter((w: string) => w.trim().length > 0);
    
    return words.length;
}

/**
 * Strip HTML tags from content and return plain text
 * Works with TipTap HTML content
 */
export function htmlToText(html: string): string {
    if (!html || html.trim() === '') return '';
    
    return convert(html, {
        wordwrap: false,
        preserveNewlines: true,
        selectors: [
            { selector: 'a', options: { ignoreHref: true } },
            { selector: 'img', format: 'skip' },
        ]
    });
}

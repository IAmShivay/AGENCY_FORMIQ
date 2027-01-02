'use client';

import { useEffect } from 'react';

/**
 * Root layout hard-codes `<html lang="en">`. Native-language market pages wrap
 * their content in a `lang` attribute, and this keeps the document element in
 * sync after mount so assistive tech and crawlers that execute JavaScript see
 * the right page language. Restores English when navigating away.
 */
export default function DocumentLangSync({ lang }: { lang?: string }) {
  useEffect(() => {
    if (!lang) return;
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);

  return null;
}

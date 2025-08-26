import { useState } from 'react';

export const useClipboard = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy: ', err);
      setCopied(false);
    }
  };

  return { copied, copy };
};
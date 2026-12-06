import { useEffect } from 'react';

/**
 * Keeps the browser tab title synchronized with the active page route.
 */
export function usePageTitle(title) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
}


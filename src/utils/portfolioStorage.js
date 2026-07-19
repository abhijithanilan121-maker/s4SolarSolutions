import { useEffect, useState } from 'react';
import { portfolioSeed, portfolioStorageKey } from '../data';

export function usePortfolioItems() {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem(portfolioStorageKey);
    if (!raw) return portfolioSeed;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : portfolioSeed;
    } catch {
      return portfolioSeed;
    }
  });

  useEffect(() => {
    localStorage.setItem(portfolioStorageKey, JSON.stringify(items));
  }, [items]);

  return [items, setItems];
}

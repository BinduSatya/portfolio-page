import { useCallback, useEffect, useState } from 'react';

const KEY = 'portfolio-theme';

const readTheme = () => {
  try {
    return localStorage.getItem(KEY) === 'night' ? 'night' : 'day';
  } catch {
    return 'day';
  }
};

// Set before the first paint, so the page never flashes in the wrong colours.
document.documentElement.dataset.theme = readTheme();

export function useDayNight() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'day' ? 'night' : 'day')), []);
  return [theme, toggle];
}

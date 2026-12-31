import { useEffect, useState } from 'react';

// Counts from 0 to `total` with a short pause between steps. Heavy parts of the
// scene are added one per step, so the page never stops responding for long.
export const useSteps = (on, total, pause = 60) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!on || count >= total) return undefined;
    const timer = setTimeout(() => setCount(count + 1), pause);
    return () => clearTimeout(timer);
  }, [on, count, total, pause]);
  return count;
};

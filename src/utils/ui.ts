import { useEffect, useState } from 'react';

export function useLoading() {
  const [isLoading, setLoading] = useState(false);

  const load = (asyncFunc: Function) => async (...args: any[]) => {
    setLoading(true);
    try {
      await asyncFunc(...args);
    } finally {
      setLoading(false);
    }
  };

  return [isLoading, load] as const;
}
import { useEffect, useState } from 'react';
import { Dish, getDish } from '../../services/dishService';


export function useDish(id: string) {
  const [result, setResult] = useState<{ id: string; dish?: Dish; error?: string }>();

  useEffect(() => {
    const controller = new AbortController();

    getDish(id, controller.signal)
      .then((dish) => setResult({ id, dish }))
      .catch((err: Error) => {
        if (!controller.signal.aborted) setResult({ id, error: err.message });
      });

    return () => controller.abort();
  }, [id]);

  // A result that belongs to a previous id counts as "still loading"
  const current = result?.id === id ? result : undefined;
  return { dish: current?.dish, error: current?.error, loading: !current };
}
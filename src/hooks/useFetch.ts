import { useState, useEffect, useCallback } from 'react';

type Result<T> = { data: T | null; loading: boolean; error: Error | null; refetch: () => void };

const useFetch = <T,>(url: string | null): Result<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [version, setVersion] = useState(0); // change to trigger refetch

  const refetch = useCallback(() => setVersion(v => v + 1), []);

  useEffect(() => {
    let cancelled = false;
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((json) => { if (!cancelled) setData(json); })
      .catch((err) => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [url, version]);

  return { data, loading, error, refetch };
};

export default useFetch;

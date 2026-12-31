import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [data, setData] = useState();

  useEffect(() => {
    let abortController = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError();
        setData();

        const response = await fetch(url, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        let data = await response.json();
        setData(data);
      } catch (e) {
        if (e.name === "AbortError") {
          return;
        }
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      abortController.abort();
    }
  }, [url]);

  return { data, loading, error }
}

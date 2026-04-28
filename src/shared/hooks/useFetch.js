import { useEffect } from "react";
import { useState } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {signal: controller.signal});

        if (!response.ok) throw new Error("Error al realizar la petición");

        const data = await response.json();

        setData(data);
      } catch (error) {
        if (error.name === "AbortError") return;

        setError(error.message | "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchData()

    return () => {
        controller.abort()
    }

  }, [url]);

  return {data, loading, error}
};

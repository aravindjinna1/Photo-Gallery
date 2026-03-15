import { useState, useEffect } from "react";


function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; 

    async function fetchPhotos() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://picsum.photos/v2/list?limit=30");

        if (!res.ok) {
          throw new Error(`Failed to load photos (${res.status})`);
        }

        const data = await res.json();

        if (!cancelled) {
          setPhotos(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong while fetching photos.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchPhotos();

    return () => {
      cancelled = true;
    };
  }, []);

  return { photos, loading, error };
}

export default useFetchPhotos;

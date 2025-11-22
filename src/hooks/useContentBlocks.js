// client/src/hooks/useContentBlocks.js
import { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

export function useContentBlocks(page) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let stop = false;
    setLoading(true);
    fetch(`${API}/public/content?page=${encodeURIComponent(page)}`)
      .then(r => r.json())
      .then(d => { if (!stop) setItems(Array.isArray(d) ? d : []); })
      .finally(() => { if (!stop) setLoading(false); });
    return () => { stop = true; };
  }, [page]);

  return { items, loading };
}

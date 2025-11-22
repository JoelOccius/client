const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

export function usePageBlocks(page, lang) {
  const [blocks, setBlocks] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true); setError("");
        const res = await fetch(`${API}/public/content?page=${encodeURIComponent(page)}&lang=${encodeURIComponent(lang)}&t=${Date.now()}`, {
          // evite kach agresif
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (alive) setBlocks(Array.isArray(data) ? data : []);
      } catch (e) {
        if (alive) setError(e.message || "failed");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [page, lang]);

  return { blocks, loading, error };
}

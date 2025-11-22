// client/src/api/content.js
const API = import.meta.env.VITE_API_URL || "";

export async function fetchPublicContent({ page, lang }) {
  const qs = new URLSearchParams({
    page,
    ...(lang ? { lang } : {}),
    t: String(Date.now()),            // cache-buster
  });
  const res = await fetch(`${API}/public/content?${qs.toString()}`, {
    cache: 'no-store',
    headers: { 'Cache-Control': 'no-cache' },
  });
  if (!res.ok) {
    const txt = await res.text().catch(()=>'');
    throw new Error(`Load failed: ${res.status} ${txt}`);
  }
  return res.json();
}

export async function deleteContent(id, token) {
  const res = await fetch(`${API}/admin/content/${id}`, {
    method: 'DELETE',
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  if (res.status === 204) return true;          // backend nou an voye 204
  if (!res.ok) {
    const txt = await res.text().catch(()=> '');
    throw new Error(`Delete failed: ${res.status} ${txt}`);
  }
  return true;
}


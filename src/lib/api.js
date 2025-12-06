// api.js

// Backend URL la soti nan .env (VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL;

// Fonksyon entènn pou fè tout requêtes yo
async function request(path, options = {}) {
  // Asire gen "/" ant domain lan ak route la
  const url = `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API error ${res.status} ${text}`);
  }

  // Si pa gen body (204, elatriye), pa eseye parse json
  if (res.status === 204) return null;

  return res.json();
}

// 👉 Fonksyon jeneral ou ka itilize nenpòt kote
export function apiGet(path) {
  return request(path);
}

export function apiPost(path, data) {
  return request(path, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function apiPut(path, data) {
  return request(path, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function apiDelete(path) {
  return request(path, {
    method: "DELETE",
  });
}

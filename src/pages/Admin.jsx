import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

// Videyo oswa imaj?
const isVideo = (u) => /\.(mp4|webm|ogg)$/i.test(u || "");

// Helper fetch (jere JSON/text + erè)
async function apiFetch(path, { method = "GET", token, body, isForm } = {}) {
  const headers = {};
  if (!isForm) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const ct = res.headers.get("content-type") || "";
  const raw = await (ct.includes("application/json") ? res.json() : res.text());
  if (!res.ok) {
    const msg = typeof raw === "string" ? raw : raw?.error || raw?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return raw;
}

export default function Admin() {
  /* ---------- AUTH ---------- */
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [authErr, setAuthErr] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function doLogin(e) {
    e.preventDefault();
    setAuthErr("");
    try {
      const data = await apiFetch("/auth/login", { method: "POST", body: { email, password } });
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch {
      setAuthErr("Login failed. Verify email/password.");
    }
  }
  function logout() {
    localStorage.removeItem("token");
    setToken("");
  }

  if (!token) {
    return (
      <div className="max-w-md mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Admin Login</h1>
        <form onSubmit={doLogin} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              className="w-full border rounded px-3 py-2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              className="w-full border rounded px-3 py-2"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {authErr && <p className="text-red-600 text-sm">{authErr}</p>}
          <button className="bg-black text-white px-4 py-2 rounded">Login</button>
        </form>

        <div className="mt-6 p-3 border rounded">
          <p className="text-sm mb-2">Ou deja gen JWT? Kole li isit:</p>
          <ManualTokenSetter
            onSave={(t) => {
              localStorage.setItem("token", t);
              setToken(t);
            }}
          />
        </div>
      </div>
    );
  }

  /* ---------- GLOBAL UI + ETAT ---------- */
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Filters admin
  const [pageFilter, setPageFilter] = useState("home");
  const [onlyActive, setOnlyActive] = useState(false); // false => tout (enkli efase), true => sèlman aktif

  // Blocks / preview
  const [blocks, setBlocks] = useState([]);

  // Create/Edit form
  const [editingId, setEditingId] = useState(null);
  const [type, setType] = useState("image"); // image|video|text|html
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [position, setPosition] = useState(1);
  const [slot, setSlot] = useState("body"); // body|header|footer

  // Media
  const [mediaSource, setMediaSource] = useState("upload"); // upload|url
  const [file, setFile] = useState(null);
  const [uploadUrl, setUploadUrl] = useState("");
  const [mediaUrlInput, setMediaUrlInput] = useState("");

  // Header scroll
  const [scrollText, setScrollText] = useState("");
  const [scrollId, setScrollId] = useState(null);

  // CHARGE lis blòk yo depi /admin/content (AVÈK JWT) + params
  useEffect(() => {
    loadBlocks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, pageFilter, onlyActive]);

  async function loadBlocks() {
    try {
      const qs = new URLSearchParams({
        ...(pageFilter ? { page: pageFilter } : {}),
        ...(onlyActive ? { onlyActive: "true" } : {}),
      }).toString();

      const r = await fetch(`${API}/admin/content?${qs}`, {
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        cache: "no-store",
      });
      if (!r.ok) {
        const t = await r.text();
        throw new Error(t || `HTTP ${r.status}`);
      }
      const j = await r.json();
      const list = Array.isArray(j) ? j : [];
      setBlocks(list);

      // opsyonèl: jere scrollText otomatikman sou paj k ap edite a
      const header = list.find(
        (b) =>
          b.slot === "header" ||
          (b.title?.toLowerCase() === "scroll" && (b.type === "text" || b.type === "html"))
      );
      if (header) {
        setScrollId(header.id);
        setScrollText(header.body || "");
      } else {
        setScrollId(null);
        setScrollText("");
      }
    } catch (e) {
      console.warn("loadBlocks admin error:", e);
      setBlocks([]);
    }
  }

  function requireToken() {
    if (!token) {
      setMsg("❌ Pa gen token. Ouvri sesyon oswa mete token.");
      return false;
    }
    return true;
  }

  // Upload si bezwen (backend route: /admin/upload ak kle 'file')
  async function doUploadIfNeeded() {
    if (type !== "image" && type !== "video") return null;

    if (mediaSource === "url") {
      if (!mediaUrlInput.trim()) throw new Error("Mete yon URL medya.");
      return mediaUrlInput.trim();
    }
    if (uploadUrl) return uploadUrl;
    if (!file) throw new Error("Chwazi yon fichye oswa chanje Media Source → URL.");

    const fd = new FormData();
    fd.append("title", title || "");
    fd.append("description", body || "");
    fd.append("file", file); // <<< kle kòrèk la

    const r = await fetch(`${API}/admin/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: fd,
    });

    const ct = r.headers.get("content-type") || "";
    const raw = await (ct.includes("application/json") ? r.json() : r.text());
    if (!r.ok) {
      const em = typeof raw === "string" ? raw : raw?.error || raw?.message || "Upload echwe";
      throw new Error(em);
    }

    const url = raw?.post?.imageUrl || raw?.url;
    if (!url) throw new Error("Pa jwenn URL imaj la nan repons lan.");
    setUploadUrl(url); // pou preview
    return url;
  }

  function resetForm() {
    setEditingId(null);
    setType("image");
    setTitle("");
    setBody("");
    setPosition(1);
    setSlot("body");
    setMediaSource("upload");
    setFile(null);
    setUploadUrl("");
    setMediaUrlInput("");
    setMsg("");
  }

  async function handleSave() {
    try {
      if (!requireToken()) return;
      setMsg("");
      setLoading(true);

      let media_url = null;
      if (type === "image" || type === "video") {
        media_url = await doUploadIfNeeded();
      } else if ((type === "text" || type === "html") && !body.trim()) {
        throw new Error("Ekri tèks/HTML la pou tip sa a.");
      }

      const payload = {
        page: pageFilter || "home",
        slot,
        type,
        title,
        body,
        media_url,
        position: Number(position) || 1,
      };

      const url = editingId ? `/admin/content/${editingId}` : `/admin/content`;
      const method = editingId ? "PUT" : "POST";

      await apiFetch(url, { method, token, body: payload });
      setMsg(editingId ? "✅ Blòk modifye" : "✅ Blòk kreye");
      resetForm();
      await loadBlocks();
    } catch (e) {
      setMsg("❌ " + e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(b) {
    setEditingId(b.id);
    setType((b.type || "image").toLowerCase());
    setTitle(b.title || "");
    setBody(b.body || "");
    setPosition(b.position ?? 1);
    setSlot(b.slot || "body");
    if (b.media_url) {
      setMediaSource("url");
      setMediaUrlInput(b.media_url);
      setUploadUrl(b.media_url);
    } else {
      setMediaSource("upload");
      setMediaUrlInput("");
      setUploadUrl("");
    }
    setFile(null);
    setMsg("");
  }

  async function handleDelete(id) {
    if (!requireToken()) return;
    if (!confirm("Efase blòk sa a?")) return;
    try {
      setMsg("");
      setLoading(true);
      await apiFetch(`/admin/content/${id}`, { method: "DELETE", token });
      setMsg("🗑️ Efase ok");
      await loadBlocks();
    } catch (e) {
      setMsg("❌ " + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveScroll() {
    try {
      if (!requireToken()) return;
      setMsg("");
      setLoading(true);
      const payload = {
        page: pageFilter || "home",
        slot: "header",
        type: "text",
        title: "scroll",
        body: scrollText || "",
        position: 0,
      };
      const url = scrollId ? `/admin/content/${scrollId}` : `/admin/content`;
      const method = scrollId ? "PUT" : "POST";
      const j = await apiFetch(url, { method, token, body: payload });
      if (!scrollId && j?.id) setScrollId(j.id);
      setMsg("✅ Scroll message sove");
      await loadBlocks();
    } catch (e) {
      setMsg("❌ " + e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <button onClick={logout} className="px-3 py-1 rounded border">
          Logout
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="border rounded-lg p-4 bg-white mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-sm mb-1">Page</label>
          <input
            className="border p-2 rounded"
            placeholder="home"
            value={pageFilter}
            onChange={(e) => setPageFilter(e.target.value.toLowerCase())}
          />
        </div>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={onlyActive}
            onChange={(e) => setOnlyActive(e.target.checked)}
          />
          Only active
        </label>
        <button className="px-3 py-2 border rounded" onClick={loadBlocks}>Refresh</button>
      </div>

      {/* HEADER SCROLL MESSAGE */}
      <div className="border rounded-lg p-4 bg-white mb-8">
        <h2 className="font-semibold mb-3">Header Scroll Message</h2>
        <textarea
          rows={2}
          className="border w-full p-2 rounded mb-3"
          placeholder="Ekri mesaj ki defile nan header la"
          value={scrollText}
          onChange={(e) => setScrollText(e.target.value)}
        />
        <button onClick={saveScroll} disabled={loading} className="px-4 py-2 rounded bg-black text-white">
          {loading ? "..." : "Save Scroll"}
        </button>
      </div>

      {/* CREATE / EDIT BLOCK */}
      <div className="border rounded-lg p-4 bg-white">
        <h2 className="font-semibold mb-3">{editingId ? "Modifye blòk" : "Kreye blòk"}</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Slot</label>
            <select className="border p-2 rounded w-full" value={slot} onChange={(e) => setSlot(e.target.value)}>
              <option value="body">body</option>
              <option value="header">header</option>
              <option value="footer">footer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Tip</label>
            <select className="border p-2 rounded w-full" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="text">Text</option>
              <option value="html">HTML</option>
            </select>
          </div>
        </div>

        {(type === "image" || type === "video") && (
          <div className="mt-3">
            <div className="flex items-center gap-4 mb-2">
              <label className="flex items-center gap-2">
                <input type="radio" checked={mediaSource === "upload"} onChange={() => setMediaSource("upload")} />
                Upload
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" checked={mediaSource === "url"} onChange={() => setMediaSource("url")} />
                URL
              </label>
            </div>

            {mediaSource === "upload" ? (
              <div className="flex items-center gap-3">
                <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <button
                  onClick={async () => {
                    try {
                      setMsg("");
                      setLoading(true);
                      const url = await doUploadIfNeeded();
                      setMsg("✅ Upload ok (" + url + ")");
                    } catch (e) {
                      setMsg("❌ " + e.message);
                    } finally {
                      setLoading(false);
                    }
                  }}
                  className="px-3 py-1 border rounded"
                  disabled={loading}
                >
                  Upload
                </button>
              </div>
            ) : (
              <input
                className="border w-full p-2 rounded"
                placeholder="/uploads/xxx.jpg oswa https://..."
                value={mediaUrlInput}
                onChange={(e) => setMediaUrlInput(e.target.value)}
              />
            )}

            {(uploadUrl || mediaUrlInput) && (
              <div className="mt-3">
                <p className="text-sm">Preview:</p>
                {isVideo(uploadUrl || mediaUrlInput) ? (
                  <video src={uploadUrl || mediaUrlInput} controls className="w-full max-w-lg rounded" />
                ) : (
                  <img src={uploadUrl || mediaUrlInput} className="w-full max-w-lg rounded" />
                )}
              </div>
            )}
          </div>
        )}

        <label className="block text-sm mt-4 mb-1">Tit</label>
        <input
          className="border w-full p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tit blòk la"
        />

        <label className="block text-sm mt-3 mb-1">Deskripsyon / Tèks</label>
        <textarea
          rows={3}
          className="border w-full p-2 rounded"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Opsyonèl pou image/video; obligatwa pou text/html"
        />

        <label className="block text-sm mt-3 mb-1">Pozisyon</label>
        <input
          type="number"
          className="border w-full p-2 rounded mb-4"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <div className="flex gap-3">
          <button onClick={handleSave} disabled={loading} className="px-4 py-2 rounded bg-black text-white">
            {editingId ? (loading ? "Saving..." : "Save changes") : (loading ? "Saving..." : "Create Block")}
          </button>
          {editingId && (
            <button className="px-4 py-2 rounded border" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>

        {msg && <p className="mt-3">{msg}</p>}
      </div>

      {/* LIST BLOCKS (preview) */}
      <div className="mt-8">
        <h3 className="font-semibold mb-3">Blocks sou “{pageFilter || 'home'}” {onlyActive ? "(aktif sèlman)" : "(tout)"} </h3>
        <div className="space-y-3">
          {blocks.map((b) => (
            <div key={b.id} className="border rounded p-3 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">
                    {b.title || "(san tit)"}{" "}
                    <span className="opacity-60">
                      ({b.type}
                      {b.slot ? ` · ${b.slot}` : ""})
                      {b.deleted_at ? " · (deleted)" : ""}
                      {b.is_active === false ? " · (inactive)" : ""}
                    </span>
                  </div>
                  <div className="text-xs opacity-70">pos: {b.position ?? 0} · id: {b.id}</div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 border rounded" onClick={() => handleEdit(b)}>
                    Edit
                  </button>
                  <button className="px-3 py-1 border rounded text-red-600" onClick={() => handleDelete(b.id)}>
                    Delete
                  </button>
                </div>
              </div>
              {b.media_url && (
                <div className="mt-2">
                  {isVideo(b.media_url) ? (
                    <video src={b.media_url} controls className="w-full max-w-lg rounded" />
                  ) : (
                    <img src={b.media_url} className="w-full max-w-lg rounded" />
                  )}
                </div>
              )}
              {b.body && <p className="mt-2 text-sm">{b.body}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Ti komponan pou mete JWT manyèlman si w vle */
function ManualTokenSetter({ onSave }) {
  const [val, setVal] = useState("");
  return (
    <div className="flex gap-2">
      <input
        className="border w-full p-2 rounded"
        placeholder="JWT token..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button className="px-3 py-2 rounded bg-black text-white" onClick={() => val && onSave(val)}>
        Sove
      </button>
    </div>
  );
}




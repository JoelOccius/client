/*export default function Sermons() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Sermons</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">Browse recent sermons and be encouraged by God’s Word.</div>
      <img className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?sermon,preaching" alt="Sermons" />
    </section>
  )
}*/

/*port { useTranslation } from "react-i18next"

export default function Sermons() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("sermons_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("sermons_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Sermon.jpg"
        alt="sermons"
      />
    </section>
  )
}*/










// client/src/pages/Sermons.jsx
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Sermons() {
  const { t } = useTranslation();
  const API = useMemo(() => import.meta.env.VITE_API_URL || "http://localhost:5000", []);

  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Konvèti /uploads/xxx -> http://localhost:5000/uploads/xxx
  const toAbs = (u) =>
    !u ? "" : u.startsWith("http") ? u : `${API}${u.startsWith("/") ? "" : "/"}${u}`;

  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url || "");

  useEffect(() => {
    let stop = false;
    (async () => {
      try {
        setLoading(true);
        setErr("");
        // Ranmase blòk pou paj "sermons"
        const r = await fetch(`${API}/public/content?page=sermons`);
        const j = await r.json();
        if (!stop) setBlocks(Array.isArray(j) ? j : []);
      } catch (e) {
        if (!stop) setErr(e.message || "fetch error");
      } finally {
        if (!stop) setLoading(false);
      }
    })();
    return () => { stop = true; };
  }, [API]);

  // Triye pa position pou lòd prediktib
  const items = [...blocks].sort((a, b) => (a?.position ?? 0) - (b?.position ?? 0));

  // ➜ Fallback si pa gen anyen nan Admin
  if (!loading && !err && items.length === 0) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("sermons")}</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
          {t("sermons_text")}
        </p>
        <img
          className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
          src="/assets/Sermon.jpg"
          alt={t("sermons")}
        />
      </section>
    );
  }

  // ➜ Kontni dinamik ki soti nan Admin
  return (
    <main className="max-w-5xl mx-auto p-6 min-h-screen">
      {loading && <p>Loading…</p>}
      {err && <p className="text-red-600">Error: {err}</p>}

      {!loading && !err && (
        <div className="space-y-6">
          {items.map((b) => {
            const type = (b.type || "").toLowerCase();
            const title = b.title || "";
            const body = b.body ?? b.content ?? b.description ?? "";
            const media = b.media_url ?? b.mediaUrl ?? b.url ?? b.src ?? "";
            const mediaSrc = toAbs(media);

            return (
              <article key={b.id ?? `${type}-${title}`} className="border rounded-lg p-4 bg-white">
                {title && <h3 className="text-xl font-semibold mb-2">{title}</h3>}

                {/* MEDIA si genyen */}
                {media && !isVideo(media) && (
                  <img src={mediaSrc} alt={title || "image"} className="w-full h-auto rounded mb-2" />
                )}
                {media && isVideo(media) && (
                  <video src={mediaSrc} controls className="w-full rounded mb-2" />
                )}

                {/* BODY */}
                {type === "html" ? (
                  <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: body || "" }} />
                ) : (
                  body && <p className="leading-7 whitespace-pre-wrap">{body}</p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

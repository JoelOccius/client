/*export default function Services() {
  const items = [
    {title:'Sunday Worship', desc:'Every Sunday at 10 AM'},
    {title:'Bible Study', desc:'Wednesdays at 7 PM'},
    {title:'Youth Night', desc:'Fridays at 6 PM'},
    {title:'Prayer Meeting', desc:'Saturdays at 8 AM'}
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Our Services</h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(i => (
          <li key={i.title} className="rounded-xl bg-white p-6 shadow hover:shadow-lg">
            <h3 className="text-xl font-bold">{i.title}</h3>
            <p className="mt-2 text-gray-600">{i.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}*/


/*import Layout from "../components/Layout";
import { useTranslation } from "react-i18next"

export default function Services() {
  const { t } = useTranslation()
  return (
    <Layout>
      <h2 className="text-3xl font-bold text-primary mb-4">{t("Our Services")}</h2>
      <p className="text-lg text-gray-700">
        {t("This is the Services page. Add details here about your church services, worship times, and special gatherings.")}
      </p>
    </Layout>
  );
}*/








// client/src/pages/Services.jsx
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Services() {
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
        // Ranmase blòk pou paj "services"
        const r = await fetch(`${API}/public/content?page=services`);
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

  // Triye pa position
  const items = [...blocks].sort((a, b) => (a?.position ?? 0) - (b?.position ?? 0));

  // Fallback orijinal la si pa gen kontni nan Admin
  if (!loading && !err && items.length === 0) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("services_title")}</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
          {t("services_text")}
        </p>
        <img
          className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
          src="/assets/Service.jpg"
          alt="services"
        />
      </section>
    );
  }

  // Sinon, rann blòk ki soti nan Admin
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

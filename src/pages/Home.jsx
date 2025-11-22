/*export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-extrabold text-indigo-700">Welcome to Pentecostal Mana</h2>
      <p className="mt-4 text-lg text-gray-600">Experience God’s presence, grow in the Word, and build lasting community.</p>
      <img className="mx-auto mt-6 w-full max-w-4xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?church,faith" alt="Church Hero" />
      <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">
        {[
          {title:'Plan a Visit',desc:'Let us welcome you this Sunday.'},
          {title:'Watch Sermons',desc:'Catch up on the latest messages.'},
          {title:'Join a Ministry',desc:'Serve and grow with us.'},
        ].map((c) => (
          <div key={c.title} className="rounded-xl bg-white p-6 shadow hover:shadow-lg">
            <h3 className="text-lg font-bold">{c.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}*/

/*import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <h2 className="text-3xl font-bold text-primary mb-4">Welcome to Church Starter</h2>
      <p className="text-lg">
        This is a modern React + Tailwind template for your church website.
      </p>
    </Layout>
  );
}*/

/*export default function Home() {
  return (
    <div className="bg-light min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-serif text-primary mb-4">
        ¡Bienvenidos a la iglesia pentecostal mana! 🙏
      </h1>
      <p>Jesucristo es el camino la verdad y la vida,ven a recibir su toque de amor.</p>

      <br />  <br />
      <h1>Pastores:Romón JR Martínez y Yolanda Reyes</h1> <br />
      <h1>DOMINGO 2:30 PM</h1> <br />
      <p>MIERCOLES 7:00 pm </p>
      <h2>7165639141</h2>
      <p>Dirección: 735 CLEVELAND DR,CHEEKTOWAGA,NY 14225</p>
      <p className="text-dark text-lg mb-6">
        ¡Paz y bendiciones para ti!
      </p>
      <button className="bg-primary text-black px-6 py-3 rounded-lg shadow hover:bg-secondary transition">
        Entrar
      </button>
    </div>
  );
}*/

// import React from "react";
/*import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
    >
      <Link to="/app/dashboard"></Link>
      {/* Overlay pou fè tèks la pi vizib */
      /*<div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-serif text-white mb-4">
          ¡Bienvenidos a la iglesia pentecostal mana! 🙏
        </h1>
        <p className="text-white mb-6">
          Jesucristo es el camino la verdad y la vida, ven a recibir su toque de amor.
        </p>

        <h1 className="text-white font-bold">
          Pastores: Romón JR Martínez y Yolanda Reyes
        </h1>
        <h1 className="text-white mt-2">DOMINGO 2:30 PM</h1>
        <p className="text-white mt-1">MIERCOLES 7:00 PM</p>
        <h2 className="text-white mt-2">📞 7165639141</h2>
        <p className="text-white mt-2">
          📍 735 CLEVELAND DR, CHEEKTOWAGA, NY 14225
        </p>

        <p className="text-white text-lg mt-4 mb-6">¡Paz y bendiciones para ti!</p>

        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
          Entrar
        </button>
      </div>
    </div>
  );
}*/


/*import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
    >
      {/* Overlay pou fè tèks la pi vizib *
      <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-serif text-white mb-4">
          ¡Bienvenidos a la iglesia pentecostal mana! 🙏
        </h1>
        <p className="text-white mb-6">
          Jesucristo es el camino la verdad y la vida, ven a recibir su toque de amor.
        </p>

        <h1 className="text-white font-bold">
          Pastores: Romón JR Martínez y Yolanda Reyes
        </h1>
        <h1 className="text-white mt-2">DOMINGO 2:30 PM</h1>
        <p className="text-white mt-1">MIERCOLES 7:00 PM</p>
        <h2 className="text-white mt-2">📞 7165639141</h2>
        <p className="text-white mt-2">
          📍 735 CLEVELAND DR, CHEEKTOWAGA, NY 14225
        </p>

        <p className="text-white text-lg mt-4 mb-6">¡Paz y bendiciones para ti!</p>

        {/* Bouton ki redirije ak Link *
        <Link to="/app/dashboard">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
            Entrar
          </button>
        </Link>
      </div>
    </div>
  );
}*/
/* import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const API = useMemo(() => import.meta.env.VITE_API_URL || "http://localhost:5000", []);

  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let stop = false;
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const r = await fetch(`${API}/public/content?page=home`);
        const j = await r.json();
        if (!stop) {
          // 🔍 log pou verifye estrikti a
          console.log("HOME blocks:", j);
          setBlocks(Array.isArray(j) ? j : []);
        }
      } catch (e) {
        if (!stop) setErr(e.message || "fetch error");
      } finally {
        if (!stop) setLoading(false);
      }
    })();
    return () => { stop = true; };
  }, [API]);

  // helper pou detekte si yon media se videyo
  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url || "");

  return (
    <div className="min-h-screen">
      {/* HERO *
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
      >
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
          <h1 className="text-4xl font-serif text-white mb-4">{t("welcome")}</h1>
          <p className="text-white mb-6">{t("verse")}</p>

          <h1 className="text-white font-bold">{t("pastors")}</h1>
          <h1 className="text-white mt-2">{t("sunday")}</h1>
          <p className="text-white mt-1">{t("wednesday")}</p>
          <h2 className="text-white mt-2">{t("phone")}</h2>
          <p className="text-white mt-2">{t("address")}</p>

          <p className="text-white text-lg mt-4 mb-6">{t("blessing")}</p>

          <Link to="/app/dashboard">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
              {t("enter")}
            </button>
          </Link>
        </div>
      </div>

      {/* KONTNI DINAMIK *
      <main className="max-w-5xl mx-auto p-6">
        {loading && <p>Loading…</p>}
        {err && <p className="text-red-600">Error: {err}</p>}
        {!loading && !err && blocks.length === 0 && (
          <p className="text-gray-500">Pa gen kontni pou “home” ankò.</p>
        )}

        <div className="space-y-6">
          {blocks.map((b) => {
            // fallback si backend pa t normalize: pran varyan posib yo
            const type = (b.type || "").toLowerCase();
            const title = b.title || "";
            const body = b.body ?? b.content ?? b.description ?? "";
            const media =
              b.media_url ?? b.mediaUrl ?? b.url ?? b.src ?? "";

            return (
              <div key={b.id ?? `${type}-${title}`} className="border rounded-lg p-4 bg-white">
                {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}

                {(type === "text" || (!type && body && !media)) && (
                  <p className="leading-7 whitespace-pre-wrap">{body}</p>
                )}

                {type === "html" && (
                  <div
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: body || "" }}
                  />
                )}

                {(type === "image" || (!type && media && !isVideo(media))) && media && (
                  <img src={media} alt={title || "image"} className="w-full h-auto rounded" />
                )}

                {(type === "video" || (!type && media && isVideo(media))) && media && (
                  <video src={media} controls className="w-full rounded" />
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

 */




/*import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const API = useMemo(() => import.meta.env.VITE_API_URL || "http://localhost:5000", []);

  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let stop = false;
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const r = await fetch(`${API}/public/content?page=home`);
        const j = await r.json();
        if (!stop) {
          console.log("HOME blocks:", j);
          setBlocks(Array.isArray(j) ? j : []);
        }
      } catch (e) {
        if (!stop) setErr(e.message || "fetch error");
      } finally {
        if (!stop) setLoading(false);
      }
    })();
    return () => { stop = true; };
  }, [API]);

  // helper pou detekte si yon media se videyo
  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url || "");

  // 🔧 CHANJMAN: triyaj pa position pou yon lòd prediktib
  const items = [...blocks].sort(
    (a, b) => (a?.position ?? 0) - (b?.position ?? 0)
  );

  return (
    <div className="min-h-screen">
      {/* HERO *

      <div
        className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
      >
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
          <h1 className="text-4xl font-serif text-white mb-4">{t("welcome")}</h1>
          <p className="text-white mb-6">{t("verse")}</p>

          <h1 className="text-white font-bold">{t("pastors")}</h1>
          <h1 className="text-white mt-2">{t("sunday")}</h1>
          <p className="text-white mt-1">{t("wednesday")}</p>
          <h2 className="text-white mt-2">{t("phone")}</h2>
          <p className="text-white mt-2">{t("address")}</p>

          <p className="text-white text-lg mt-4 mb-6">{t("blessing")}</p>

          <Link to="/app/dashboard">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
              {t("enter")}
            </button>
          </Link>
        </div>
      </div>

      {/* KONTNI DINAMIK *
      <main className="max-w-5xl mx-auto p-6">
        {loading && <p>Loading…</p>}
        {err && <p className="text-red-600">Error: {err}</p>}
        {!loading && !err && items.length === 0 && (
          <p className="text-gray-500">Pa gen kontni pou “home” ankò.</p>
        )}

        <div className="space-y-6">
          {items.map((b) => {
            // 🔧 CHANJMAN: normalize epi montre body apre media tou
            const type = (b.type || "").toLowerCase();
            const title = b.title || "";
            const body = b.body ?? b.content ?? b.description ?? "";
            const media = b.media_url ?? b.mediaUrl ?? b.url ?? b.src ?? "";

            return (
              <div key={b.id ?? `${type}-${title}`} className="border rounded-lg p-4 bg-white">
                {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}

                {/* MEDIA (si genyen) *
                {media && !isVideo(media) && (
                  <img src={media} alt={title || "image"} className="w-full h-auto rounded" />
                )}
                {media && isVideo(media) && (
                  <video src={media} controls className="w-full rounded" />
                )}

                {/* BODY / DESKRIPSYON *
                {type === "html" ? (
                  <div
                    className="prose max-w-none mt-2"
                    dangerouslySetInnerHTML={{ __html: body || "" }}
                  />
                ) : (
                  body && <p className="mt-2 leading-7 whitespace-pre-wrap">{body}</p>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}*/

// client/src/pages/Home.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t, i18n } = useTranslation();
  const API = useMemo(() => import.meta.env.VITE_API_URL || "http://localhost:5050", []);
  const lang = (i18n.resolvedLanguage || i18n.language || "en").toLowerCase();

  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // fè /uploads/... vin absoli
  const toAbs = (u) => (!u ? "" : u.startsWith("http") ? u : `${API}${u.startsWith("/") ? "" : "/"}${u}`);
  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url || "");

  useEffect(() => {
    let stop = false;
    (async () => {
      try {
        setLoading(true);
        setErr("");
        // AJOUTE lang + anti-cache pou kontni tradui a
        //const url = `${API}/public/content?page=home&lang=${encodeURIComponent(lang)}&_=${Date.now()}`;
        //const r = await fetch(url, { cache: "no-store", headers: { "Cache-Control": "no-cache" } });
        const url = `${API}/public/content?page=home&lang=${encodeURIComponent(lang)}&_=${Date.now()}`;
        // Retire headers "Cache-Control" ak "cache: no-store" ki kreye preflight lan
        const r = await fetch(url, { mode: "cors" }); // ou ka menm pa mete opsyon ditou

        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = await r.json();
        if (!stop) {
          console.log("HOME blocks:", j);
          setBlocks(Array.isArray(j) ? j : []);
        }
      } catch (e) {
        if (!stop) setErr(e.message || "fetch error");
      } finally {
        if (!stop) setLoading(false);
      }
    })();
    return () => { stop = true; };
  }, [API, lang]); // ← re-fetch lè lang chanje

  // triyaj pa position
  const items = [...blocks].sort((a, b) => (a?.position ?? 0) - (b?.position ?? 0));

  return (
    <div className="min-h-screen">
      {/* HERO (etikèt UI yo toujou soti nan i18next) */}
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
      >
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
          <h1 className="text-4xl font-serif text-white mb-4">{t("welcome")}</h1>
          <p className="text-white mb-6">{t("verse")}</p>

          <h1 className="text-white font-bold">{t("pastors")}</h1>
          <h1 className="text-white mt-2">{t("sunday")}</h1>
          <p className="text-white mt-1">{t("wednesday")}</p>
          <h2 className="text-white mt-2">{t("phone")}</h2>
          <p className="text-white mt-2">{t("address")}</p>

          <p className="text-white text-lg mt-4 mb-6">{t("blessing")}</p>

          <Link to="/app/dashboard">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
              {t("enter")}
            </button>
          </Link>
        </div>
      </div>

      {/* KONTNI DINAMIK */}
      <main className="max-w-5xl mx-auto p-6">
        {loading && <p>Loading…</p>}
        {err && <p className="text-red-600">Error: {err}</p>}
        {!loading && !err && items.length === 0 && (
          <p className="text-gray-500">Pa gen kontni pou “home” ankò.</p>
        )}

        <div className="space-y-6">
          {items.map((b) => {
            const type = (b.type || "").toLowerCase();
            const title = b.title || "";
            const body = b.body ?? b.content ?? b.description ?? "";
            const media = b.media_url ?? b.mediaUrl ?? b.url ?? b.src ?? "";
            const mediaSrc = toAbs(media);

            return (
              <div key={b.id ?? `${type}-${title}`} className="border rounded-lg p-4 bg-white">
                {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}

                {/* MEDIA (si genyen) */}
                {media && !isVideo(media) && (
                  <img src={mediaSrc} alt={title || "image"} className="w-full h-auto rounded" />
                )}
                {media && isVideo(media) && (
                  <video src={mediaSrc} controls className="w-full rounded" />
                )}

                {/* BODY / DESKRIPSYON */}
                {type === "html" ? (
                  <div className="prose max-w-none mt-2" dangerouslySetInnerHTML={{ __html: body || "" }} />
                ) : (
                  body && <p className="mt-2 leading-7 whitespace-pre-wrap">{body}</p>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}


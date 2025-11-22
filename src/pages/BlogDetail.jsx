/*import { useParams, Link } from 'react-router-dom'
export default function BlogDetail(){
  const { id } = useParams()
  return (
    <section className="prose max-w-none prose-indigo">
      <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← Back to Blog</Link>
      <h2>Blog Post #{id}</h2>
      <p>This is a sample blog detail page. Replace with content fetched from your API.</p>
      <img className="rounded-xl shadow" src={`/assets/Bible.avif${id}`} alt="Blog" />
    </section>
  )
}*/











// client/src/pages/BlogDetail.jsx
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function BlogDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const API = useMemo(() => import.meta.env.VITE_API_URL || "http://localhost:5000", []);
  const toAbs = (u) => (!u ? "" : u.startsWith("http") ? u : `${API}${u.startsWith("/") ? "" : "/"}${u}`);
  const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test(url || "");

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let stop = false;
    (async () => {
      try {
        setLoading(true);
        setErr("");

        // N ap pran tout blòk paj "blog" yo epi chèche sa ki matche ak id la
        const r = await fetch(`${API}/public/content?page=blog`);
        const list = await r.json();

        if (stop) return;
        const wantedId = Number(id);
        const found = Array.isArray(list) ? list.find((b) => Number(b.id) === wantedId) : null;
        setPost(found || null);
      } catch (e) {
        if (!stop) setErr(e.message || "fetch error");
      } finally {
        if (!stop) setLoading(false);
      }
    })();
    return () => { stop = true; };
  }, [API, id]);

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← {t("back_to_blog")}</Link>
        <p className="mt-4">Loading…</p>
      </main>
    );
  }

  if (err) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← {t("back_to_blog")}</Link>
        <p className="mt-4 text-red-600">Error: {err}</p>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← {t("back_to_blog")}</Link>
        <h2 className="text-2xl font-semibold mt-4">{t("blog_post")} #{id}</h2>
        <p className="mt-2 text-gray-600">{t("not_found") || "Pa jwenn atik la."}</p>
        <img className="rounded-xl shadow mt-6" src="/assets/Bible.avif" alt={`Blog ${id}`} />
      </main>
    );
  }

  const type = (post.type || "").toLowerCase();
  const title = post.title || `${t("blog_post")} #${id}`;
  const body = post.body ?? post.content ?? post.description ?? "";
  const media = post.media_url ?? post.mediaUrl ?? post.url ?? post.src ?? "";
  const mediaSrc = toAbs(media);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← {t("back_to_blog")}</Link>

      <article className="prose max-w-none prose-indigo mt-4">
        <h2>{title}</h2>

        {/* MEDIA si genyen */}
        {media && !isVideo(media) && (
          <img className="rounded-xl shadow my-4" src={mediaSrc} alt={title} />
        )}
        {media && isVideo(media) && (
          <video className="rounded-xl shadow my-4 w-full" src={mediaSrc} controls />
        )}

        {/* BODY */}
        {type === "html" ? (
          <div dangerouslySetInnerHTML={{ __html: body || "" }} />
        ) : (
          body && <p className="leading-7 whitespace-pre-wrap">{body}</p>
        )}
      </article>
    </main>
  );
}

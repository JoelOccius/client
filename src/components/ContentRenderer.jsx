export default function ContentRenderer({ items }) {
  if (!items?.length) return null;
  return (
    <div>
      {items.map(block => (
        <section key={block.id} style={{ margin: "16px 0" }}>
          {block.title && <h3 style={{ marginBottom: 6 }}>{block.title}</h3>}
          {block.type === "text"  && <p dangerouslySetInnerHTML={{ __html: escapeHtml(block.body || "") }} />}
          {block.type === "html"  && <div dangerouslySetInnerHTML={{ __html: block.body || "" }} />}
          {block.type === "image" && block.media_url && (
            <img src={block.media_url} alt={block.title||""} style={{ maxWidth: "100%", height: "auto" }} />
          )}
          {block.type === "video" && block.media_url && (
            isYouTube(block.media_url)
              ? <iframe width="560" height="315" src={toYouTubeEmbed(block.media_url)} title={block.title||""} frameBorder="0" allowFullScreen />
              : <video src={block.media_url} controls style={{ maxWidth: "100%" }} />
          )}
        </section>
      ))}
    </div>
  );
}

function isYouTube(url) {
  return /youtube\.com|youtu\.be/.test(url);
}
function toYouTubeEmbed(url) {
  // senp konvèsyon
  const idMatch = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  const id = idMatch?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : url;
}
function escapeHtml(text) {
  return (text || "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;");
}

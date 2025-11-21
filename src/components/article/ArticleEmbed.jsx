import "./article.css";

export default function ArticleEmbed({ url, height = "100vh" }) {
  return (
    <div className="w-full overflow-hidden" style={{ height }}>
      <iframe
        src={url}
        className="w-full h-full border-0"
        title="Embedded Article"
        loading="lazy"
      />
    </div>
  );
}

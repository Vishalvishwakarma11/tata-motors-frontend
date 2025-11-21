import { useParams } from "react-router-dom";
import ArticleEmbed from "./ArticleEmbed";
import { articles } from "./data/articles";

export default function Article() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === Number(id));

  if (!article) return <p>Article Not Found</p>;

  if (article.embedUrl) {
    return <ArticleEmbed url={article.embedUrl} />;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 pt-10">
      <img
        src={article.image}
        alt={article.title}
        className="w-full rounded-xl mb-6"
      />
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-gray-500 mb-6">{article.date}</p>
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}

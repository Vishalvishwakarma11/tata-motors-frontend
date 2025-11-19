// src/components/NewsEventsComponent.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import About_us from "../../assets/images/brand-story/news-events/About-us.avif";
import Dropdown from "./DropDown";

const articles = [
  {
    id: 1,
    category: "News",
    title: "TATA.ev launches EV portfolio in Mauritius",
    description:
      "TATA.ev, in collaboration with Allied Motors, launched its comprehensive EV portfolio in Mauritius today...",
    image: About_us,
    date: "2025-11-15",
  },
  {
    id: 2,
    category: "News",
    title: "TATA.ev expands to new markets",
    description:
      "TATA.ev continues its global expansion with new partnerships and innovative EV solutions...",
    image: About_us,
    date: "2025-11-10",
  },
];

const itemsPerPage = 4;
const formatDate = (isoString) => {
  const d = new Date(isoString);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

const NewsEventsComponent = () => {
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles =
    filter === "All" ? articles : articles.filter((a) => a.category === filter);
  const firstPageItems = filteredArticles.slice(0, 6);
  const paginatedItems = filteredArticles.slice(6);
  const totalPages = Math.ceil(paginatedItems.length / itemsPerPage) + 1;
  const startIndex = (currentPage - 2) * itemsPerPage;
  const displayedItems =
    currentPage === 1
      ? firstPageItems
      : paginatedItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="mx-auto p-4 max-w-7xl">
      <div className="md:flex justify-between items-center mb-6">
        <p className="text-2xl font-bold">Latest</p>
        <Dropdown filter={filter} setFilter={setFilter} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {displayedItems.map((article) => (
          <article
            key={article.id}
            className="bg-white overflow-hidden flex flex-col rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative w-full pt-[56.25%] overflow-hidden bg-gray-100">
              <img
                src={article.image}
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col flex-grow p-5">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">{article.category}</span>
                <span className="text-gray-400">
                  {formatDate(article.date)}
                </span>
              </div>
              <h3 className="text-xl font-semibold line-clamp-3 mb-3">
                {article.title}
              </h3>
              <p className="text-gray-600 text-base font-light line-clamp-3 flex-grow">
                {article.description}
              </p>
              <Link
                to={`/article/${article.id}`}
                className="mt-4 text-[#307fe2] text-sm font-medium hover:underline inline-flex items-center"
              >
                Read More <span className="ml-1">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-10 pt-8 border-t border-gray-200">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            ← Prev
          </button>
          <div className="flex items-center space-x-2 text-sm">
            <span className="font-semibold">{currentPage}</span>
            <span className="text-gray-500">/ {totalPages}</span>
          </div>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:bg-blue-50"
            }`}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsEventsComponent;

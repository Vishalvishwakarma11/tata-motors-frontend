import React, { useState } from "react";
import Dropdown from "./DropDown";
import { Link } from "react-router-dom";
import newsimage from "../../assets/images/overview-nexon-ev/book-a-test-drive-2.avif";

const articles = [
  {
    id: 1,
    category: "Events",
    title: "Bharat Mobility Global Expo 2024",
    description:
      "Tata Motors, India's leading SUV manufacturer, today introduced a special, limited period CAMO edition of India's #1 selling car, Tata...",
    image: newsimage,
  },
];

const itemsPerPage = 4;

const NewsEventsComponent = () => {
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles =
    filter == "All"
      ? articles
      : articles.filter((article) => article.category == filter);

  const firstPageItems = filteredArticles.slice(0, 6);
  const paginatedItems = filteredArticles.slice(6);

  const totalPages = Math.ceil(paginatedItems.length / itemsPerPage) + 1;
  const startIndex = (currentPage - 2) * itemsPerPage;
  const displayedItems =
    currentPage == 1
      ? firstPageItems
      : paginatedItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="mx-auto p-4">
      <div className="md:flex justify-between items-center mb-4">
        <p className="text-2xl font-bold">Latest</p>
        <Dropdown filter={filter} setFilter={setFilter} />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {displayedItems.map((article) => (
          <div key={article.id} className="overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[320px] object-cover"
            />
            <div className="flex flex-col flex-grow p-4">
              <p className="text-gray-500 text-sm mb-3">{article.category}</p>
              <p className="text-[20px] font-semibold flex-grow line-clamp-[3] mb-5">
                {article.title}
              </p>
              <p className="text-[#7a8084] mb-2 line-clamp-[3] mt-2 text-base font-light flex-grow">
                {article.description}
              </p>
              <Link
                to="/article"
                className="text-[#307fe2] inline pr-2 text-[15px] font-normal leading-[17.6px] tracking-[0.64px]"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6  pt-10 pb-16 border-b">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage == 1}
            className={`text-gray-500 ${
              currentPage == 1 ? "cursor-not-allowed opacity-50" : ""
            }`}
          >
            ← Prev
          </button>

          <div className="flex items-center space-x-2">
            <span className="font-semibold">{currentPage}</span>
            <span>/ {totalPages}</span>
          </div>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage == totalPages}
            className={`text-blue-500 ${
              currentPage == totalPages ? "cursor-not-allowed opacity-50" : ""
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

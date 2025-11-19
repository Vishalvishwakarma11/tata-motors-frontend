// src/components/ArticleHeadline.jsx
import React from "react";
import { useParams, useSearchParams } from "react-router-dom";
import newroom1 from "../../assets/images/brand-story/news-events/Newsroom1.avif";
import newroom2 from "../../assets/images/brand-story/news-events/Newsroom2.avif";

// === MULTIPLE ARTICLES DATA ===
const articlesData = {
  1: {
    title: "TATA.ev launches EV portfolio in Mauritius",
    author: "Jyotiradh Tofany",
    date: "May 17, 2025",
    heroImage: newroom1,
    introImage: newroom1,
    executiveImage: newroom2,
    executiveName:
      "Mr. James Ngan, Managing Director, Allied Motors, Mauritius",
    evModels: [
      {
        name: "Tiago.ev",
        image: "https://placehold.co/600x400",
        specs: [
          "Fun, smart, and easy—delivers a hassle-free EV experience",
          "Multi-mode regen, City & Sport modes",
          "25.7kWh battery, ~250 km range",
          "0-80% in 58 mins",
        ],
      },
      {
        name: "Punch.ev",
        image: "https://placehold.co/600x400",
        specs: [
          "Compact SUV with bold design",
          "35.5 kWh, 90 kW, 190 Nm torque",
          "270-290 km range",
          "360° camera, JBL audio",
        ],
      },
      {
        name: "Nexon.ev",
        image: "https://placehold.co/600x400",
        specs: [
          "Game-changer in electric SUV segment",
          "45 kWh, 106 kW, 375+ km range",
          "0-100 in 8.9s",
          "26.03 cm touchscreen, JBL audio",
        ],
      },
    ],
    quotes: [
      {
        text: "We are thrilled to introduce our electric vehicle portfolio in Mauritius...",
        author:
          "Mr. Vivek Khandelwal, Head International Business, Tata Passenger Electric Mobility Ltd.",
      },
      {
        text: "Our partnership with TATA.ev is a game-changer for Mauritius...",
        author: "Mr. James Ngan, Managing Director, Allied Motors, Mauritius",
      },
    ],
  },
  2: {
    title: "TATA.ev expands to new markets with Allied Motors",
    author: "Jyotiradh Tofany",
    date: "May 17, 2025",
    heroImage: newroom1,
    introImage: newroom1,
    executiveImage: newroom2,
    executiveName:
      "Mr. James Ngan, Managing Director, Allied Motors, Mauritius",
    evModels: [
      {
        name: "Tiago.ev",
        image: "https://placehold.co/600x400",
        specs: ["25.7kWh, ~250 km range", "0-80% in 58 mins"],
      },
      {
        name: "Punch.ev",
        image: "https://placehold.co/600x400",
        specs: ["35.5 kWh, 90 kW", "270-290 km range"],
      },
      {
        name: "Nexon.ev",
        image: "https://placehold.co/600x400",
        specs: ["45 kWh, 375+ km range", "0-100 in 8.9s"],
      },
    ],
    quotes: [
      {
        text: "We are excited to bring sustainable mobility to new regions...",
        author: "Mr. Vivek Khandelwal",
      },
      {
        text: "This is just the beginning of electric mobility in Mauritius...",
        author: "Mr. James Ngan",
      },
    ],
  },
};

// === REUSABLE COMPONENTS ===
const ImageCard = ({ src, alt, caption }) => (
  <figure className="my-8">
    <img src={src} alt={alt} className="w-full rounded-lg shadow-lg" />
    {caption && (
      <figcaption className="text-center text-sm text-gray-600 mt-2">
        {caption}
      </figcaption>
    )}
  </figure>
);

const Quote = ({ text, author }) => (
  <blockquote className="border-l-4 border-red-600 pl-6 italic text-gray-800 my-10 text-lg leading-relaxed">
    <p>"{text}"</p>
    <footer className="text-sm mt-3 font-semibold text-gray-700">
      — {author}
    </footer>
  </blockquote>
);

const EVModelCard = ({ name, image, specs }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <img src={image} alt={name} className="w-full h-48 object-cover" />
    <div className="p-5">
      <h3 className="font-bold text-xl mb-3 text-gray-900">{name}</h3>
      <ul className="text-sm text-gray-600 space-y-1">
        {specs.map((spec, i) => (
          <li key={i}>• {spec}</li>
        ))}
      </ul>
    </div>
  </div>
);

// === MAIN COMPONENT ===
const ArticleHeadline = () => {
  const { id } = useParams(); // /article/1 → id = "1"
  const [searchParams] = useSearchParams();
  const sectionId = searchParams.get("id"); // ?id=2

  const articleId = id ? parseInt(id) : 1;
  const article = articlesData[articleId] || articlesData[1];

  // Dynamic sections
  const sections = [
    {
      content: (
        <>
          <ImageCard src={article.heroImage} alt="Launch Event" />
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            {article.title}
          </h1>
          <p className="text-center text-gray-500 italic mb-10">
            by {article.author} | {article.date}
          </p>
        </>
      ),
    },
    {
      content: (
        <>
          <ImageCard src={article.introImage} alt="Team on stage" />
          <p className="text-gray-700 leading-relaxed mb-8 text-justify">
            TATA.ev, India's largest 4-wheeler electric vehicle manufacturer and
            a subsidiary of Tata Motors, in collaboration with Allied Motors,
            launched its comprehensive EV portfolio in Mauritius today...
          </p>
          <Quote
            text={article.quotes[0].text}
            author={article.quotes[0].author}
          />
        </>
      ),
    },
    {
      content: (
        <>
          <ImageCard
            src={article.executiveImage}
            alt={article.executiveName}
            caption={article.executiveName}
          />
          <Quote
            text={article.quotes[1].text}
            author={article.quotes[1].author}
          />
        </>
      ),
    },
    {
      content: (
        <section className="bg-white rounded-2xl p-8 my-12 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800">
            About the TATA.ev portfolio:
          </h2>
          <div className="grid md:grid-cols-1 gap-8">
            {article.evModels.map((model, i) => (
              <EVModelCard key={i} {...model} />
            ))}
          </div>
        </section>
      ),
    },
  ];

  const sectionsWithId = sections.map((s, i) => ({
    id: i + 1,
    content: s.content,
  }));
  const filtered = sectionId
    ? sectionsWithId.filter((s) => s.id === parseInt(sectionId))
    : sectionsWithId;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Section Nav */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex flex-wrap justify-center gap-2">
          {sectionsWithId.map((s) => (
            <a
              key={s.id}
              href={`/article/${articleId}?id=${s.id}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                parseInt(sectionId) === s.id
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Section {s.id}
            </a>
          ))}
          <a
            href={`/article/${articleId}`}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Full Article
          </a>
        </div>
      </nav>

      <main className="container mx-auto px-4 max-w-5xl py-8">
        {filtered.map((section) => (
          <section
            key={section.id}
            id={`section-${section.id}`}
            className="mb-16 scroll-mt-24"
          >
            {section.content}
          </section>
        ))}
      </main>
    </div>
  );
};

export default ArticleHeadline;

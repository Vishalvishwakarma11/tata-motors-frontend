import { Link } from "react-router-dom";

const DealerFinder = ({ data }) => {
  const isRight = data.position === "right";

  return (
    <div className="max-w-[1270px] mx-auto px-4">
      {/* ===== Desktop View ===== */}
      <div
        className={`relative hidden md:flex w-full min-h-[450px] bg-cover bg-center items-center ${
          isRight ? "justify-end" : "justify-start"
        }`}
        style={{ backgroundImage: `url(${data.desktopImage})` }}
      >
        <div className="min-h-[350px] p-12 max-w-[410px] flex flex-col justify-between m-16 bg-white">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {data.title}
            </h2>
            <p className="text-gray-500 text-lg mb-6">{data.description}</p>
          </div>

          <Link
            to={data.buttonLink}
            className="flex items-center gap-2 text-[#307fe2] max-w-max"
          >
            {data.buttonText}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5l6 6m0 0l-6 6m6-6H3"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* ===== Mobile View ===== */}
      <div className="md:hidden">
        {/* Mobile Image */}
        <div
          className="w-full h-[260px] bg-cover bg-center"
          style={{ backgroundImage: `url(${data.mobileImage})` }}
        />

        {/* Mobile Content */}
        <div className="bg-white px-4 py-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            {data.title}
          </h2>
          <p className="text-gray-600 mb-5">{data.description}</p>

          <Link
            to={data.buttonLink}
            className="flex items-center gap-2 text-[#307fe2]"
          >
            {data.buttonText}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5l6 6m0 0l-6 6m6-6H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DealerFinder;

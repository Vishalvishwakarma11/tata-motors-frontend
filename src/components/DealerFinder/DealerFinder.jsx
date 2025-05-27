import { Link } from "react-router-dom";

const DealerFinder = ({ data }) => {
  const isRight = data.position === "right";

  return (
    <div className="max-w-[1270px] mx-auto px-4">
      <div
        className={`relative w-full md:min-h-[450px] min-h-[300px] bg-cover bg-center flex items-center ${
          isRight ? "justify-end" : "justify-start"
        }`}
        style={{ backgroundImage: `url(${data.backgroundImage})` }}
      >
        <div className="md:min-h-[350px] p-12 md:max-w-[410px] flex-col justify-between hidden md:flex w-full m-4 md:m-16 bg-white">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {data.title}
            </h2>
            <p className="text-gray-500 font-light text-lg mb-6">
              {data.description}
            </p>
          </div>
          <Link
            to={data.buttonLink}
            className="flex items-center gap-2 max-w-max transition-colors text-[#307fe2]"
          >
            {data.buttonText}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 ml-1"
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

      {/* Mobile View */}
      <div className="relative md:hidden block z-10 py-8 md:max-w-md w-full md:m-9 m-0 bg-white px-4 pt-[40px]">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">{data.title}</h2>
        <p className="text-gray-600 mb-6">{data.description}</p>
        <Link
          to={data.buttonLink}
          className="flex items-center gap-2 text-[#307fe2] max-w-max transition-colors"
        >
          {data.buttonText}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 ml-1"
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
  );
};

export default DealerFinder;

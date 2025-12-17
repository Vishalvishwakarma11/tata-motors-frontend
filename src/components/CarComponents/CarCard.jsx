import { Link } from "react-router-dom";

const CarCard = ({ carData, bookBtn = false, isRight }) => {
  const handleDownload = (brochureFile) => {
    if (!brochureFile) return;

    const rawName = brochureFile.split("/").pop().replace(".pdf", "");

    const displayName = rawName
      .replace(/_?brochure$/i, "")
      .replace(/[-_]/g, "")
      .replace(/\.?ev$/i, ".ev")
      .replace(/^./, (c) => c.toUpperCase());

    const link = document.createElement("a");
    link.href = brochureFile;
    link.download = `${displayName}_Brochure.pdf`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`bg-[#f8f8f8] md:p-[100px] py-8 px-4 md:grid items-center ${
        isRight && "justify-center"
      } md:max-w-[65%] md:w-[65%]  `}
    >
      <div className="md:max-w-[400px]">
        <p className="md:text-6xl text-5xl text-[#383737] md:mb-6 mb-2 font-semibold">
          {carData?.heading}
        </p>
        <h2 className="text-xl font-semibold text-black mb-1 ">
          {carData?.subHeading}
        </h2>
        <p className="text-lg text-[#7a8084] mt-4">{carData?.description}</p>

        <div className="flex flex-col gap-4 mt-6">
          <div className="md:flex md:items-center gap-8">
            <Link
              to="/test-drive"
              className="flex items-center text-blue-500 whitespace-nowrap"
            >
              Schedule a Test Drive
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

            {carData?.brochure && (
              <div
                onClick={() => handleDownload(carData?.brochure)}
                className="flex cursor-pointer items-center text-blue-500 mt-4 md:mt-0 whitespace-nowrap"
              >
                Download Brochure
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
              </div>
            )}
          </div>

          {bookBtn ? (
            <Link
              to="/service"
              className="flex items-center text-blue-500 whitespace-nowrap"
            >
              Book a Service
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
          ) : (
            <Link
              to={carData?.heading.toLowerCase() + "/overview"}
              className="flex items-center text-blue-500 whitespace-nowrap"
            >
              Learn more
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
          )}
        </div>
      </div>
    </div>
  );
};

export default CarCard;

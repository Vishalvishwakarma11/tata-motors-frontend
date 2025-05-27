import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const TestDriveCard = ({ isRight = false, data }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (data?.buttonLink) {
      navigate(data.buttonLink);
    }
  };

  return (
    <div className="max-w-[1270px] mx-auto md:px-4 pt-10 pb-14">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`w-full bg-white md:flex ${
          isRight ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          <img
            src={data?.imageSrc}
            alt="Car"
            className="w-full h-full min-h-[350px] object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full bg-[#f8f8f8] md:w-1/2 p-6 md:p-[40px_50px_40px_50px] lg:p-[40px_114px_40px_50px] flex justify-between flex-col "
        >
          <div>
            <p className="text-[30px] leading-[30px] font-medium text-[#383737] mb-4">
              {data?.title}
            </p>
            <p className="text-[18px] leading-[22px] font-light text-[#7a8084] mb-6">
              {data?.description}
            </p>
          </div>

          <button
            onClick={handleClick}
            className="text-[16px] leading-[18px] font-normal text-[#307fe2] mt-10 flex items-center gap-2"
          >
            {data?.buttonText}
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
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TestDriveCard;

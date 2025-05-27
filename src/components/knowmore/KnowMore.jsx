import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { IoCloseSharp } from "react-icons/io5";

const KnowMore = ({ isRight = false, img }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-[1270px] px-4 mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`w-full bg-white shadow-lg md:flex ${
          isRight ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          <img src={img} alt="Car" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full bg-[#f8f8f8] md:w-1/2 p-6 md:p-[40px_50px_40px_50px] lg:p-[40px_114px_40px_50px] flex justify-between flex-col"
        >
          <div>
            <p className="text-[30px] leading-[30px] font-medium text-[#383737] mb-4">
              Discover our wide range of financing options
            </p>
            <p className="text-[18px] leading-[22px] font-light text-[#7a8084] mb-6">
              Buying a new Tata car is an exciting experience for everyone. At
              Tata Motors, we make sure the journey is seamless by ensuring that
              our customers can avail customized loan options that are fast,
              convenient, and hassle-free. Personalize loan and repayment plan
              to finance your brand-new Tata car, at the click of a button.
            </p>
          </div>

          <button
            onClick={handleClick}
            className="text-[16px] leading-[18px] font-normal text-[#307fe2] mt-10 flex items-center gap-2"
          >
            Know more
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

      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.7 }}
            className="bg-white p-6 pr-10 rounded-lg max-w-[850px] w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              <IoCloseSharp
                color="#000"
                className="cursor-pointer text-[28px] md:text-[40px]"
              />
            </button>
            <p className="text-lg font-light text-[#383737] mb-4">
              Customers convenience is our top priority, and we strive to
              improve ourselves to serve our customers well. Vehicle financing
              is a preferred way for customers to own their dream car. We,
              through our e-financing solution, want to ensure complete
              hassle-free, transparent, and convenient option to address this
              requirement.
            </p>
            <p className="text-lg font-light text-[#383737] mb-4">
              Key features of our e-financing solution:
            </p>
            <ul className="list-disc pl-5 text-lg font-light text-[#383737] mb-4">
              <li className="mb-1">
                Easy 'Do It Yourself' steps for financing till loan
                disbursement.
              </li>
              <li className="mb-1">
                Complete transparency of vehicle loan terms, charges etc.
              </li>
              <li className="mb-1">Instant processing of your vehicle loan.</li>
              <li className="mb-1">
                Easy access to support in case of any difficulty.
              </li>
              <li className="mb-1">Paperless process.</li>
              <li className="mb-1">Regular update on your loan application.</li>
            </ul>
            <p className="text-lg font-light text-[#383737]">
              Do opt for our e-financing option after getting your Booking
              confirmation.
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default KnowMore;

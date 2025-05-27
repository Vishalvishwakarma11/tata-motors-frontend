// ActionFloatingButtons.jsx
import { useState } from "react";
import { MdOutlinePhoneCallback } from "react-icons/md";
import { FaCar } from "react-icons/fa";
import ModelForm from "./ModelForm";

const ActionFloatingButtons = () => {
  const [modalType, setModalType] = useState(null);

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-10 bg-[#212529] shadow-[0_6px_30px_rgba(0,0,0,0.5)] text-white py-3 px-0 flex justify-evenly items-center gap-8">
        <div
          className="flex flex-col sm:flex-row items-center text-center gap-1 sm:gap-2 cursor-pointer"
          onClick={() => setModalType("callback")}
        >
          <span className="text-xl text-white">
            <MdOutlinePhoneCallback />
          </span>
          <span className="text-base text-white">Request a call back</span>
        </div>

        <div className="w-px h-10 bg-white"></div>

        <div
          className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 cursor-pointer text-center"
          onClick={() => setModalType("testDrive")}
        >
          <span className="text-xl">
            <FaCar />
          </span>
          <span className="text-base text-white">Request a Test Drive</span>
        </div>
      </div>

      {modalType && (
        <ModelForm type={modalType} onClose={() => setModalType(null)} />
      )}
    </>
  );
};

export default ActionFloatingButtons;

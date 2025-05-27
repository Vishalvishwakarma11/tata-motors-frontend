import React from "react";
import headsetImage from "../../assets/images/call-center/call_svg.svg";
import mailImage from "../../assets/images/call-center/Email.svg";

const contactOptions = [
  {
    id: "phone",
    icon: (
      <img
        src={headsetImage}
        alt="Headset"
        className="w-9 h-9 object-contain"
      />
    ),
    title: "Phone",
    description:
      "Our service experts are ready to take your call every day from 9AM - 9PM.",
    label: "Call",
    value: "1800 209 8282",
    isPhone: true,
  },
  {
    id: "email",
    icon: (
      <img src={mailImage} alt="email" className="w-9 h-9 object-contain" />
    ),
    title: "Email",
    description:
      "You will receive a confirmation email confirming your request has been logged. We will get back to you in 3 - 5 days.",
    value: "customercare@tatamotors.com",
    isEmail: true,
  },
];

const GetInTouch = () => {
  return (
    <div className="px-4 bg-white text-center">
      <p className="text-xl text-[#282828] sm:text-2xl md:text-3xl font-medium mb-10">
        Still need more help?{" "}
        <span className="text-[#383737]">Get in touch</span>
      </p>

      <div className="max-w-3xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {contactOptions.map((option) => (
          <div
            key={option.id}
            className="bg-gray-50 lg:p-10 pt-[40px] px-[16px] pb-[24px] flex flex-col items-center text-center shadow-sm transition"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 border-2 border-[#307fe2] rounded-full flex items-center justify-center mb-4">
              {option.icon}
            </div>
            <div className="w-full text-left">
              <p className="text-xl font-medium mb-2 text-[#383737]">
                {option.title}
              </p>
              <p className="lg:text-lg font-light sm:text-base text-gray-700 mb-4">
                {option.description}
              </p>
              {option.label && (
                <p className="text-lg font-light sm:text-base text-[#7a8084]">
                  {option.label}
                </p>
              )}

              {option.isEmail ? (
                <a
                  href={`mailto:${option.value}`}
                  className="text-[#307fe2] text-sm sm:text-base break-all"
                >
                  {option.value}
                </a>
              ) : option.isPhone ? (
                <a
                  href={`tel:${option.value.replace(/\s+/g, "")}`}
                  className="text-[#307fe2] text-sm sm:text-base font-semibold"
                >
                  {option.value}
                </a>
              ) : (
                <p className="text-[#282828] text-sm sm:text-base font-semibold">
                  {option.value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetInTouch;

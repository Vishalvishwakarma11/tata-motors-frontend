import React, { useState } from "react";

const RegisterInterestComponent = ({ data }) => {
  const [activeId, setActiveId] = useState(null);

  const handleClick = (id) => {
    setActiveId((prev) => (prev == id ? null : id));
  };

  return (
    <>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col justify-center">
          {data.title && (
            <p className="text-[#383737] font-semibold lg:text-[40px] text-2xl mb-6 text-center">
              {data.title}
            </p>
          )}
          {(data?.subtitle || data?.subtitletwo) && (
            <p className="font-poppins text-[20px] font-medium leading-[20px] mb-4 text-center">
              <span className="text-[#7a8084]">{data.subtitle}</span>
              <span className="text-[#000000]">{data.subtitletwo}</span>
            </p>
          )}

          <div className="pt-10 pb-6 flex justify-center items-center gap-20 flex-wrap">
            {data.items.map((item) => {
              const isActive = activeId == item.id;
              const IconComponent = item.component;

              return (
                <div
                  key={item.id}
                  className="flex flex-col cursor-pointer justify-center items-center"
                  onClick={() => handleClick(item.id)}
                >
                  <div
                    className={`flex justify-center border-2 border-[#307fe2] rounded-full w-20 h-20 p-3 transition-colors ${
                      isActive ? "bg-[#307fe2]" : "bg-white"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.label} Icon`}
                      className="w-full h-full object-contain"
                      style={{
                        filter: isActive ? "brightness(0) invert(1)" : "none",
                      }}
                    />
                  </div>
                  <label
                    className={`cursor-pointer mt-2 text-base ${
                      isActive ? "text-[#307fe2]" : "text-[#383737]"
                    }`}
                  >
                    {item.label}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {data.items.map(
        (item) =>
          activeId == item.id && (
            <div key={`component-${item.id}`}>
              <item.component />
            </div>
          )
      )}
    </>
  );
};

export default RegisterInterestComponent;

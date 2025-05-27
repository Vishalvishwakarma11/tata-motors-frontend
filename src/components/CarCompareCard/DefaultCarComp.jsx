import compare_default_new from "../../assets/images/compare-default-new.png";

const DefaultCarComp = ({ height }) => {
  return (
    <div
      className={`w-full text-white`}
      style={{
        background: `linear-gradient(0deg, transparent 55%, ${"#383737"} 55%)`,
        height: height ? `${height}px` : "auto",
      }}
    >
      <div className={`py-6`}>
        <p className={`mb-1 text-base `}>Tata</p>
        <p className={`text-4xl md:text-5xl font-bold `}>Model</p>
      </div>
      <div className={`relative`}>
        <img
          src={compare_default_new}
          alt="Car Display"
          className={`h-auto object-contain transition-opacity duration-500 md:max-w-[80%] mx-auto`}
        />
      </div>
    </div>
  );
};

export default DefaultCarComp;

const ChargingNetwork = ({ data }) => {
  return (
    <>
      <p className="text-3xl font-semibold md:text-4xl text-[#282828] mb-4">
        {data.heading}
      </p>
      <p className="text-[#7a8084] max-w-3xl font-light mx-auto text-base md:text-lg ">
        {data.description}
      </p>
    </>
  );
};

export default ChargingNetwork;

const PerformanceStats = ({ stats }) => {
  return (
    <section className="bg-[#282828] text-white py-10 px-4">
      <div className=" mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {stats.map((item, index) => (
          <div key={index}>
            <p className="text-[40px] font-semibold mb-2">{item.title}</p>
            <p className="text-lg font-light">
              {item.value}
              <span className="text-lg font-light ml-1">{item.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PerformanceStats;

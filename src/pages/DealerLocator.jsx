import React from "react";
import MapComponent from "../components/DealerLocator/MapComponent";
import QuickAccess from "../components/DealerLocator/QuickAccess";
import FilterSearchList from "../components/DealerLocator/FilterSearchList";

const DealerLocator = () => {
  return (
    <div className="">
      <div className="md:flex">
        <FilterSearchList />
        <MapComponent />
      </div>
      <section className="mt-10">
        <QuickAccess />
      </section>
    </div>
  );
};

export default DealerLocator;

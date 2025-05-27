import React from "react";
import { newsEvents } from "../../components/AboutUs/ourStory";
import NewsEventsComponent from "../../components/AboutUs/NewsEventsComponent";
import HeroBanner from "../../components/homeSlider/Herobanner";

const NewsEvents = () => {
  return (
    <div>
      <HeroBanner data={newsEvents} />
      <div className="max-w-[1270px] mx-auto">
        <NewsEventsComponent />
      </div>
    </div>
  );
};

export default NewsEvents;

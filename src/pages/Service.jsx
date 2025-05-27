import React from "react";
import ServiceForm from "../components/ServiceForm/ServiceForms";
import HeroBanner from "../components/homeSlider/Herobanner";
import { bookService } from "../utils/home/home";

const Service = () => {
  return <div>
    <HeroBanner data={bookService} />
    <ServiceForm />
  </div>;
};

export default Service;

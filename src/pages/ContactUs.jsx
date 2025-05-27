import React from "react";
import HeroBanner from "../components/homeSlider/Herobanner";
import ContactUsComponent from "../components/SupportComponents/ContactUsComponent";
import FaqPage from "../components/SupportComponents/FaqPage";
import GetInTouch from "../components/SupportComponents/GetInTouch";
import { support } from "../utils/home/home";

const ContactUs = () => {
  return (
    <div className="">
      <section>
        <HeroBanner data={support} />
      </section>
      <section className="py-12">
        <FaqPage />
      </section>
      <section className="py-12">
        <ContactUsComponent />
      </section>
      <section className="py-12">
        <GetInTouch />
      </section>
    </div>
  );
};

export default ContactUs;

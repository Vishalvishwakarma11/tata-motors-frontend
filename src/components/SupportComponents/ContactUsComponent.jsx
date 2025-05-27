import React from "react";
import RegisterInterestComponent from "../NewsEvents/RegisterInterestComponent";
import { combinedSalesAndService } from "../NewsEvents/registerInterest";

const ContactUsComponent = () => {
  return <RegisterInterestComponent data={combinedSalesAndService} />;
};

export default ContactUsComponent;

import React from "react";
import SalesForm from "../Sales/SalesForms";
import ContactCard from "./ContactCard";
import ContactCardData from "./ContactCardData";

const ContactForm = () => {
  return (
    <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f8f8f8] mb-12">
      <SalesForm bg="1" />
      <ContactCard
        title={ContactCardData.title}
        description={ContactCardData.description}
        contacts={ContactCardData.contacts}
      />
    </div>
  );
};

export default ContactForm;

import React from "react";

const ContactCard = ({ title, description, contacts }) => {
    return (
        <div className="bg-white p-6 w-full">
            <p className="text-2xl font-bold mb-4">{title}</p>
            <p className="text-sm text-gray-600 mb-4">{description}</p>
            {contacts.map((contact, idx) => (
                <div key={idx} className="mb-6 last:mb-0">
                    <p className="font-bold">{contact.label}</p>
                    <p className="text-black">{contact.value}</p>
                    <p className="text-sm text-gray-500">{contact.timing}</p>
                </div>
            ))}
        </div>
    );
};

export default ContactCard;
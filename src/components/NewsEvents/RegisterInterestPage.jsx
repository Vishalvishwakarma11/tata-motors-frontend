import React from "react";

import { registerInterest } from "./registerInterest";

import RegisterInterestComponent from "./RegisterInterestComponent";

const RegisterInterestPage = () => {
  return (
    <>
      <RegisterInterestComponent data={registerInterest} />
    </>
  );
};

export default RegisterInterestPage;

import React from "react";
import HeroBanner from "../components/homeSlider/Herobanner";
import ContactForm from "../components/TestDrive/contactsection";
import SectionIntro from "../components/TestDrive/SectionIntro";
import { StillHaveQuestions } from "../components/TestDrive/sectionIntroContent";
import { testDrive } from "../utils/home/home";

const TestDrive = () => {
  return (
    <>
      {/* <section>
        <SectionIntro
          title={sectionIntroContent.title}
          description={sectionIntroContent.description}
        />
      </section> */}
      <section>
        <HeroBanner data={testDrive} />
      </section>

      <section>
        <SectionIntro
          title={StillHaveQuestions.title}
          description={StillHaveQuestions.description}
        />
      </section>

      <section>
        <ContactForm />
      </section>
    </>
  );
};

export default TestDrive;

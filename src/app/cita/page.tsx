import React from "react";
import Team from "@/components/sections/Team";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import ContactHero from "@/components/sections/ContactHero";
import ContactForm from "@/components/sections/ContactForm";
const CitaPage = () => {
  return (
    <>
      <ContactForm />
      <Team />
      <EmergencyCTA></EmergencyCTA>
      <ContactHero />
    </>
  );
};
export default CitaPage;

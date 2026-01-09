import ContactForm from "@/components/sections/ContactForm";
import ContactHero from "@/components/sections/ContactHero";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import QuickContactCTA from "@/components/sections/QuickContactCTA";

const ContactPage = () => {
  return (
    <main>
     <ContactForm />
     <QuickContactCTA></QuickContactCTA>
     <ContactHero/>
     <EmergencyCTA></EmergencyCTA>
    </main>
  );
}
 
export default ContactPage;
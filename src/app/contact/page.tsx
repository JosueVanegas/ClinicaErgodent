import ContactForm from "@/components/sections/ContactForm";
import ContactHero from "@/components/sections/ContactHero";
import EmergencyCTA from "@/components/sections/EmergencyCTA";


const ContactPage = () => {
  return (
    <main>
     <ContactForm />
     <EmergencyCTA></EmergencyCTA>
          <ContactHero/>
    </main>
  );
}
 
export default ContactPage;

//import QuickContactCTA from "@/components/sections/QuickContactCTA";
import FAQAccordion from "@/components/sections/FAQs";
import Hero from "@/components/sections/Hero";
import StatsSection from "@/components/sections/Stats";
import TestimonialsSection from "@/components/sections/Testimonials";
import { VelocityText } from "@/components/sections/VelocityText";


export default function Home() {
  return (
    <main className="min-h-screen ">
      <Hero />
      <StatsSection />
      <VelocityText></VelocityText>
      <TestimonialsSection />
    <FAQAccordion/>
    </main>
  );
}
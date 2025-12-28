import CallToAction from "@/components/sections/CallToAction";
import FAQAccordion from "@/components/sections/FAQs";

import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import StatsSection from "@/components/sections/Stats";
import TestimonialsSection from "@/components/sections/Testimonials";
import { VelocityText } from "@/components/sections/VelocityText";
import WhyChooseUs from "@/components/sections/WhySection";


export default function Home() {
  return (
    <main className="min-h-screen ">
    <Hero />
    <StatsSection />
    <VelocityText/>
    <WhyChooseUs/>
    <Pricing></Pricing>
    <TestimonialsSection />
    <CallToAction />
    <FAQAccordion/>
    </main>
  );
}
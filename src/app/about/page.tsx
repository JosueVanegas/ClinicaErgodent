"use client "

import Team from "@/components/sections/Team";

import Stats from "@/components/sections/Stats";
import AboutSection from "@/components/sections/About";
import CallToAction from "@/components/sections/CallToAction";
import CertificatesSection from "@/components/sections/CertificatesSection";
export default function AboutPage() {
    return (
        <div className=" h-full mt-10">
        <AboutSection></AboutSection>
        <Stats></Stats>
           <Team></Team>
           <CertificatesSection></CertificatesSection>
           <CallToAction></CallToAction>
        </div>
    );
};
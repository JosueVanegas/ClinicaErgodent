"use client "

import Team from "@/components/sections/Team";

import Stats from "@/components/sections/Stats";
import AboutSection from "@/components/sections/About";
import CallToAction from "@/components/sections/CallToAction";
export default function AboutPage() {
    return (
        <div className=" h-full">
        <AboutSection></AboutSection>
        <Stats></Stats>
           <Team></Team>
           <CallToAction></CallToAction>
        </div>
    );
};
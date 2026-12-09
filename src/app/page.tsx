import React from "react";
import { getDictionary } from "@/i18n";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CoreWorkflowSimulator } from "@/components/CoreWorkflowSimulator";
import { FeaturesBentoSection } from "@/components/FeaturesBentoSection";
import { PlansComparison } from "@/components/PlansComparison";
import { FaqSection } from "@/components/FaqSection";
import { CtaAndFooter } from "@/components/CtaAndFooter";

export default function HomePage() {
  const dict = getDictionary("ar");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar dict={dict} />
      <main className="flex-1">
        <HeroSection dict={dict} />
        <CoreWorkflowSimulator dict={dict} />
        <FeaturesBentoSection dict={dict} />
        <PlansComparison dict={dict} />
        <FaqSection dict={dict} />
      </main>
      <CtaAndFooter dict={dict} />
    </div>
  );
}

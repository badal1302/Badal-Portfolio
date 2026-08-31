"use client";

import { useCallback, useState } from "react";
import { BootSequence } from "@/components/sections/BootSequence";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Systems } from "@/components/sections/Systems";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { Metrics } from "@/components/sections/Metrics";
import { Education } from "@/components/sections/Education";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { NavRail } from "@/components/navigation/NavRail";
import { MobileNav } from "@/components/navigation/MobileNav";
import { ReactiveBackground } from "@/components/visual/ReactiveBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { EasterEgg } from "@/components/EasterEgg";

export function PortfolioShell() {
  const [booted, setBooted] = useState(false);
  const onBootComplete = useCallback(() => setBooted(true), []);

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      {!booted && <BootSequence onComplete={onBootComplete} />}

      <div
        className={`relative z-10 transition-opacity duration-500 ${
          booted ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ReactiveBackground />
        <ScrollProgress />
        <NavRail />
        <MobileNav />
        <main className="relative z-10 lg:pl-[4.5rem]">
          <Hero />
          <Journey />
          <Systems />
          <Work />
          <Stack />
          <Metrics />
          <Education />
          <About />
          <Contact />
        </main>
        <EasterEgg />
      </div>
    </>
  );
}

import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { Decisions } from "@/components/case-study/decisions";
import { Design } from "@/components/case-study/design";
import { Flows } from "@/components/case-study/flows";
import { Hero } from "@/components/case-study/hero";
import { NextSteps } from "@/components/case-study/next-steps";
import { Overview } from "@/components/case-study/overview";
import { Personas } from "@/components/case-study/personas";
import { Problem } from "@/components/case-study/problem";
import { PrototypePreview } from "@/components/case-study/prototype-preview";

/*
 * The case study, in the section order all three portfolio projects share
 * (SPEC §0). Server-rendered and static: the only client code is the
 * wireframe/final switch and the live contrast readout.
 */
export default function CaseStudyPage() {
  return (
    <>
      <CaseStudyHeader />
      <main id="main">
        <Hero />
        <Overview />
        <Problem />
        <Personas />
        <Flows />
        <Design />
        <PrototypePreview />
        <Decisions />
        <NextSteps />
      </main>
    </>
  );
}

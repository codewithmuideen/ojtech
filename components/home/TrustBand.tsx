import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig, yearsOfExperience } from "@/lib/data/site-config";
import { trainingCourses, trainingCategories } from "@/lib/data/training";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { Eyebrow } from "@/components/shared/SectionHeading";

const figures = [
  { value: `${services.length}+`, label: "Technology services under one roof" },
  { value: `${trainingCourses.length}+`, label: `Tech courses across ${trainingCategories.length} career paths` },
  { value: `${industries.length}`, label: "Industries we build for" },
  { value: `${siteConfig.offices.length}`, label: "Offices: Ibadan & Osogbo" },
];

export function TrustBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <Image
        src="/images/team-collaboration.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/60" />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
        <Reveal>
          <Eyebrow tone="dark">Why businesses trust us</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            <CountUp value={`${yearsOfExperience()}`} /> years of{" "}
            <span className="text-gradient-brand">getting it right.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            Since {siteConfig.foundedYear} we have helped startups, schools, SMEs and public
            institutions put dependable technology to work, with a local team they can
            meet and a delivery standard that holds up anywhere.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300"
          >
            Our story and leadership <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06} className="bg-ink-950/80 p-8 backdrop-blur sm:p-10">
              <dd className="font-display text-5xl font-semibold text-white sm:text-6xl">
                <CountUp value={f.value} />
              </dd>
              <dt className="mt-3 text-sm leading-snug text-white/60">{f.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

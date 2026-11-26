import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Gem,
  HandHeart,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";

import { siteConfig, companyStats } from "@/lib/data/site-config";
import { trainingCourses } from "@/lib/data/training";
import { teamByGroup } from "@/lib/data/team";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { Eyebrow, SectionHeading } from "@/components/shared/SectionHeading";
import { LeaderCard, TeamCard } from "@/components/about/LeaderCard";
import { OfficeLocations } from "@/components/shared/OfficeLocations";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Leadership, Board of Directors & Team",
  description: `Olamitobi Technologies has built software and trained tech talent since ${siteConfig.foundedYear}, with offices in Ibadan, Oyo State and Osogbo, Osun State. Meet our founders, Board of Directors and team.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We say what we will do, then do it. Honest timelines, transparent pricing and no surprises.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We bring modern tools, cloud and AI to everyday problems, and keep learning so our clients stay ahead.",
  },
  {
    icon: Gem,
    title: "Excellence",
    text: "Clean code, careful design and thorough testing. We build to a standard that holds up anywhere.",
  },
  {
    icon: HandHeart,
    title: "Empowerment",
    text: "Through our Training Academy we turn learners into professionals and help teams own their technology.",
  },
];

export default function AboutPage() {
  const founders = teamByGroup("founders");
  const board = teamByGroup("board");
  const staff = teamByGroup("team");

  const milestones = [
    {
      year: String(siteConfig.foundedYear),
      title: "Olamitobi Technologies is founded",
      text: "We start building websites, software and IT solutions for businesses and institutions.",
    },
    {
      year: "Growth",
      title: "From websites to full digital partner",
      text: "Our work expands into mobile apps, cloud, cybersecurity, data, AI and digital transformation for clients in Nigeria and the United Kingdom.",
    },
    {
      year: "Academy",
      title: "Olamitobi Training Academy",
      text: `We formalise our training into ${trainingCourses.length}+ practical tech courses, taught in our classrooms, online and on weekends.`,
    },
    {
      year: "Today",
      title: "Two offices, one standard",
      text: "We serve clients and students from our offices in Ibadan, Oyo State and Osogbo, Osun State.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <Image
          src="/images/consulting-session.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-40 sm:pt-48 lg:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow tone="dark">About Olamitobi Technologies</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Building simple solutions for{" "}
              <span className="text-gradient-brand">complex problems.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              We are a software development, IT consulting and tech training company from
              South-West Nigeria. Since {siteConfig.foundedYear} we have helped organizations
              build better technology, and helped people build careers in it.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="brand" size="lg" asChild>
                <a href="#leadership">
                  Meet our leadership <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline-inverse" size="lg" asChild>
                <Link href="/contact">Work with us</Link>
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="border-t border-white/10 bg-ink-950/70 backdrop-blur">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:divide-x lg:divide-white/10 lg:px-8">
            {companyStats.map((s) => (
              <div key={s.label} className="py-8 lg:px-8 lg:first:pl-0">
                <dt className="text-sm text-white/55">{s.label}</dt>
                <dd className="mt-1 font-display text-4xl font-semibold sm:text-5xl">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-4/5 overflow-hidden rounded-[2rem]">
              <Image
                src="/images/training-classroom.webp"
                alt="A trainer teaching a technology class"
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-[-2rem] right-0 aspect-square w-1/2 overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
              <Image src="/images/engineering.webp" alt="" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="absolute left-6 top-6 rounded-2xl bg-ink-950/85 px-5 py-4 text-white backdrop-blur">
              <p className="font-display text-3xl font-semibold text-brand-400">{siteConfig.foundedYear}</p>
              <p className="text-xs text-white/70">Year founded</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl">
              Technology that solves real business problems.
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-700">
              <p>
                {siteConfig.name} designs, develops and delivers digital solutions for
                businesses, startups, schools, organizations and government institutions. Our
                work spans web and mobile applications, enterprise systems, cloud and SaaS
                platforms, automation, cybersecurity, data and IT consulting.
              </p>
              <p>
                Every solution we build is designed around performance, security, scalability
                and a great user experience. Just as important, we invest in people: our
                Training Academy equips the next generation of African engineers with skills
                employers need.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-mist-50 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:px-8">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-ink-950 p-10 text-white sm:p-12">
              <Target className="h-9 w-9 text-brand-400" />
              <h2 className="mt-6 font-display text-3xl font-semibold">Our mission</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                To empower businesses and people with reliable technology and practical skills
                that drive growth, improve efficiency and create lasting value.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-brand-500 p-10 text-ink-950 sm:p-12">
              <Eye className="h-9 w-9" />
              <h2 className="mt-6 font-display text-3xl font-semibold">Our vision</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-900/80">
                To become one of Africa&apos;s leading technology companies, delivering
                world-class software, digital transformation and tech education for clients
                around the globe.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our values"
            title="What we stand for."
            description="Four principles guide every project we deliver and every student we train."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="h-full">
                <div className="group flex h-full flex-col rounded-3xl border border-ink-900/10 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl hover:shadow-ink-950/5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-700 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-ink-900">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="scroll-mt-20 bg-mist-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Founders"
            description="The people who started Olamitobi Technologies and lead it today."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {founders.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <LeaderCard member={m} />
              </Reveal>
            ))}
          </div>

          <SectionHeading
            className="mt-24"
            eyebrow="Governance"
            title="Board of Directors"
            description="Our directors provide oversight, strategic direction and specialist expertise."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <LeaderCard member={m} badge="Board" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our people"
            title="The team behind the work"
            description="Engineers, designers, analysts and project leads who deliver for our clients every day."
          />
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {staff.map((m, i) => (
              <Reveal key={m.name} delay={(i % 5) * 0.05}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-ink-950 py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading tone="dark" eyebrow="Our journey" title="How we got here." />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.06} className="h-full">
                <div className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                  <span className="font-display text-sm font-semibold text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 font-display text-3xl font-semibold text-brand-400">{m.year}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OfficeLocations />
      <CTASection />
    </>
  );
}

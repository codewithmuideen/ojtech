import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  GraduationCap,
  HeartPulse,
  Phone,
  Presentation,
  Rocket,
  Sprout,
  Users,
  Wrench,
} from "lucide-react";

import { siteConfig, telHref, whatsappLink } from "@/lib/data/site-config";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow, SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Standalone campaign landing page: deliberately not linked from the navbar.
// Shared directly as www.olamitobitechnologies.com.ng/cohort

const WHATSAPP_GROUP = "https://chat.whatsapp.com/K6BLtw1x14HL3mQ9bVMbrd?s=cl&p=a&iam=2";
const ENQUIRY_PHONE = siteConfig.phones[0]; // 0813 432 4983
const WHATSAPP_CHAT = whatsappLink(
  "Hi Olamitobi Technologies, I'm interested in the next cohort (Software Development for Healthcare / Data Analytics & Data Science). Please send me more details."
);

export const metadata: Metadata = {
  title: "Next Cohort | Software Development & Data Analytics for Healthcare",
  description:
    "Enrolment is open for the next Olamitobi Technologies cohort: Software Development for Healthcare and Data Analytics & Data Science. Beginner-friendly, practical projects, career-focused. Join the WhatsApp group or call 0813 432 4983.",
  alternates: { canonical: "/cohort" },
  openGraph: {
    title: "Next Cohort: Your Pathway to a Global IT Career",
    description:
      "Software Development for Healthcare and Data Analytics & Data Science. Beginner-friendly, practical projects, career-focused. Enrolment now open.",
    url: "/cohort",
    images: [{ url: "/images/cohort/cohort-flyer.webp", width: 1000, height: 978, alt: "Olamitobi Technologies next cohort flyer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Cohort: Your Pathway to a Global IT Career",
    images: ["/images/cohort/cohort-flyer.webp"],
  },
};

const tracks = [
  {
    icon: Code2,
    label: "Track 1",
    title: "Software Development for Healthcare",
    summary: "Build healthcare web applications, clinic systems and digital health solutions.",
    modules: [
      "HTML5 & CSS3",
      "JavaScript",
      "React & Tailwind CSS",
      "SQL & Database Management",
      "Node.js & Express.js",
      "REST API Development & Integration",
      "Git & GitHub (Version Control)",
      "Deployment & Web Hosting (Vercel)",
    ],
    outcome:
      "You finish able to design, build and deploy a full web application, such as a patient booking or clinic records system.",
  },
  {
    icon: BarChart3,
    label: "Track 2",
    title: "Data Analytics & Data Science",
    summary: "Turn healthcare data into meaningful insights and dashboards.",
    modules: [
      "Microsoft Excel (Advanced)",
      "Power BI (Data Visualisation & Dashboards)",
      "SQL & Database Querying",
      "Python Programming Fundamentals",
      "Python for Data Analysis",
      "Python for Data Science",
    ],
    outcome:
      "You finish able to clean, query and analyse real datasets, and present findings in clear dashboards that support decisions.",
  },
];

const pillars = [
  {
    icon: Sprout,
    title: "Beginner-friendly",
    text: "No prior coding or data experience needed. We start from the foundations and build up step by step.",
  },
  {
    icon: Wrench,
    title: "Practical projects",
    text: "You learn by doing. Every module ends with hands-on work based on real healthcare scenarios.",
  },
  {
    icon: Briefcase,
    title: "Career-focused",
    text: "Skills that employers in Nigeria and abroad are hiring for, plus guidance on your portfolio and next steps.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare focus",
    text: "Health tech is growing fast. Build the skills to serve hospitals, clinics, pharmacies and health startups.",
  },
];

const journey = [
  { icon: GraduationCap, title: "Learn", text: "Guided lessons from experienced instructors, from the basics to industry tools." },
  { icon: Rocket, title: "Build", text: "Apply each skill on practical projects and grow a portfolio you can show." },
  { icon: Presentation, title: "Present", text: "Present your real projects, receive feedback and leave ready for opportunities." },
];

const audience = [
  "Health workers, nurses, pharmacists and lab scientists moving into health tech",
  "Students and graduates who want an in-demand tech skill",
  "Career changers starting from zero",
  "Professionals who want to work with data, dashboards and reports",
  "Anyone aiming for remote or international IT roles",
];

const faqs = [
  {
    q: "Do I need any experience to join?",
    a: "No. Both tracks are beginner-friendly. If you can use a computer and are willing to practise, you can start.",
  },
  {
    q: "Which track should I choose?",
    a: "Choose Software Development if you enjoy building apps and websites. Choose Data Analytics & Data Science if you enjoy numbers, reports and finding patterns. Not sure? Chat with us on WhatsApp and we will help you decide.",
  },
  {
    q: "Do I need a healthcare background?",
    a: "No. The projects use healthcare examples, but the skills apply to every industry, including finance, education, retail and government.",
  },
  {
    q: "How do I get the start date, schedule and fees?",
    a: `Join the cohort WhatsApp group or call ${ENQUIRY_PHONE}. All cohort updates, dates and enrolment details are shared there first.`,
  },
  {
    q: "Will I build real projects?",
    a: "Yes. Our motto for this cohort is Learn. Build. Present Real Projects. You finish with work you can show employers and clients.",
  },
];

function JoinButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "sm:justify-center" : ""}`}>
      <Button variant="brand" size="lg" asChild>
        <a href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer">
          <Users className="h-4 w-4" /> Join the WhatsApp group
        </a>
      </Button>
      <Button size="lg" className="bg-[#25D366] text-white hover:bg-[#1ebe5a]" asChild>
        <a href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
        </a>
      </Button>
      <Button variant="outline-inverse" size="lg" asChild>
        <a href={telHref(ENQUIRY_PHONE)}>
          <Phone className="h-4 w-4" /> Call {ENQUIRY_PHONE}
        </a>
      </Button>
    </div>
  );
}

function QrCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-white p-5 text-center shadow-2xl shadow-ink-950/40 ring-1 ring-brand-500/40 ${className}`}>
      <a href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer" aria-label="Join the cohort WhatsApp group">
        <Image
          src="/images/cohort/whatsapp-group-qr.svg"
          alt="QR code to join the Olamitobi Technologies cohort WhatsApp group"
          width={240}
          height={240}
          unoptimized
          className="mx-auto h-auto w-full max-w-[240px]"
        />
      </a>
      <p className="mt-3 font-display text-sm font-semibold text-ink-900">
        <WhatsAppIcon className="mr-1.5 inline h-4 w-4 align-[-3px] text-[#25D366]" />
        Scan to join the WhatsApp group
      </p>
      <p className="mt-1 text-xs text-ink-600">Or tap the code on your phone</p>
    </div>
  );
}

export default function CohortPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <Image
          src="/images/training-students.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-950/60" />
        <div className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand-500/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1fr_auto] lg:gap-16 lg:px-8 lg:pb-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              Next cohort<span className="hidden sm:inline"> · Enrolment now open</span>
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Your pathway to a <span className="text-gradient-brand">global IT career.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Join the next cohort at the Olamitobi Training Academy and choose one of two
              healthcare-focused tracks:{" "}
              <strong className="font-semibold text-white">Software Development for Healthcare</strong> or{" "}
              <strong className="font-semibold text-white">Data Analytics &amp; Data Science</strong>.
              Learn from scratch, build real projects and step into tech with confidence.
            </p>
            <div className="mt-10">
              <JoinButtons />
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              {["Beginner-friendly", "Practical projects", "Career-focused"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-400" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <QrCard className="mx-auto w-full max-w-[280px] lg:mx-0" />
        </div>
      </section>

      {/* What it is */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="What is the cohort?"
            title={
              <>
                A guided, project-based programme that takes you from <span className="text-brand-600">beginner to job-ready.</span>
              </>
            }
            description="A cohort is a group of learners who start together, learn together and finish together. You get structured lessons, instructor support, a community of peers and practical projects built around real healthcare problems."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-ink-900/10 bg-mist-50 p-6 transition-colors hover:border-brand-500/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-brand-400">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section id="tracks" className="scroll-mt-24 bg-ink-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Choose your track"
            title={<>Two tracks. One goal: <span className="text-gradient-brand">your tech career.</span></>}
            description="Pick the path that suits you. Both tracks are taught from the ground up with hands-on, healthcare-focused projects."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {tracks.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-10">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-ink-950">
                      <t.icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-400">
                      {t.label}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{t.title}</h3>
                  <p className="mt-3 text-white/70">{t.summary}</p>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">What you will learn</p>
                  <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {t.modules.map((m, n) => (
                      <li
                        key={m}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm"
                      >
                        <span className="font-display text-xs font-semibold text-brand-400">
                          {String(n + 1).padStart(2, "0")}
                        </span>
                        <span className="text-white/90">{m}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-8 flex-1 border-l-2 border-brand-500 pl-4 text-sm leading-relaxed text-white/75">
                    {t.outcome}
                  </p>
                  <div className="mt-8">
                    <Button variant="brand" asChild>
                      <a href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer">
                        Enrol in this track <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learn. Build. Present. + Who it's for */}
      <section className="bg-mist-50 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl">
              Learn. Build. Present real projects.
            </h2>
            <ol className="mt-10 space-y-6">
              {journey.map((j, i) => (
                <li key={j.title} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink-950 text-brand-400">
                    <j.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-900">
                      {i + 1}. {j.title}
                    </h3>
                    <p className="mt-1 text-ink-700">{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink-900/5 sm:p-10">
            <Eyebrow>Who it is for</Eyebrow>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink-900">
              Built for people ready to start.
            </h3>
            <ul className="mt-8 space-y-4">
              {audience.map((a) => (
                <li key={a} className="flex gap-3 text-ink-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-14 text-white sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16">
            <div className="absolute -left-32 -bottom-32 -z-10 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <Eyebrow tone="dark">Enrolment now open</Eyebrow>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                  Secure your spot in the next cohort.
                </h2>
                <ol className="mt-8 space-y-4 text-white/80">
                  <li className="flex gap-3">
                    <span className="font-display font-semibold text-brand-400">01</span>
                    <span>Scan the QR code or tap &quot;Join the WhatsApp group&quot;.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display font-semibold text-brand-400">02</span>
                    <span>Get the start date, schedule and enrolment details in the group.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-display font-semibold text-brand-400">03</span>
                    <span>
                      Have questions? Chat with us on WhatsApp or call{" "}
                      <a href={telHref(ENQUIRY_PHONE)} className="whitespace-nowrap font-semibold text-white underline decoration-brand-500 underline-offset-4">
                        {ENQUIRY_PHONE}
                      </a>
                      .
                    </span>
                  </li>
                </ol>
                <div className="mt-10">
                  <JoinButtons />
                </div>
              </div>
              <div className="grid items-center gap-6 sm:grid-cols-2">
                <QrCard className="mx-auto w-full max-w-[260px]" />
                <figure className="mx-auto w-full max-w-[260px]">
                  <a href="/images/cohort/cohort-flyer.webp" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl ring-1 ring-white/15 transition hover:ring-brand-500/60">
                    <Image
                      src="/images/cohort/cohort-flyer.webp"
                      alt="Next cohort flyer: Software Development for Healthcare and Data Analytics & Data Science"
                      width={1000}
                      height={978}
                      sizes="260px"
                      loading="lazy"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-3 text-center">
                    <a
                      href="/images/cohort/cohort-flyer.webp"
                      download="olamitobi-next-cohort-flyer.webp"
                      className="inline-flex items-center gap-2 text-sm font-medium text-brand-300 hover:text-brand-400"
                    >
                      <Download className="h-4 w-4" /> Download the flyer
                    </a>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-ink-900 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-5 text-ink-700">
              Still unsure? Call or WhatsApp{" "}
              <a href={telHref(ENQUIRY_PHONE)} className="font-semibold text-ink-900 underline decoration-brand-500 underline-offset-4">
                {ENQUIRY_PHONE}
              </a>
              . We are happy to help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" asChild>
                <Link href="/training">
                  Explore all courses <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Visit our website</Link>
              </Button>
            </div>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

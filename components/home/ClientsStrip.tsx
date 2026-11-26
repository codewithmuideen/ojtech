import { Reveal } from "@/components/motion/Reveal";

// Organizations the team has delivered for (supplied by the client).
export const clients = [
  "MacTech Nigeria",
  "Aptech Osogbo",
  "Meet Resources",
  "GalzVirt Sports",
  "Coredefense",
  "Tendaly",
  "Lunobase",
  "Dieux",
];

export function ClientsStrip() {
  return (
    <section className="border-b border-ink-900/10 bg-white py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-600">
            Trusted by organizations across Nigeria and the United Kingdom
          </p>
        </Reveal>
      </div>
      <div
        className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee items-center gap-16">
          {[...clients, ...clients].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-ink-900/35 transition-colors hover:text-ink-900 sm:text-3xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">Clients: {clients.join(", ")}</p>
    </section>
  );
}

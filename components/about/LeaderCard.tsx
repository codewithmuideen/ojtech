import Image from "next/image";
import { UserRound } from "lucide-react";

import { cn } from "@/lib/utils";
import type { TeamMember } from "@/lib/data/team";

/** Large portrait card for founders and board members. */
export function LeaderCard({ member, badge }: { member: TeamMember; badge?: string }) {
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-900 shadow-lg shadow-ink-950/10">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-white/40">
          <UserRound className="h-1/3 w-1/3" strokeWidth={1.2} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/20 to-transparent" />
      {badge && (
        <span className="absolute left-5 top-5 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-ink-950">
          {badge}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="font-display text-2xl font-semibold leading-tight">{member.name}</h3>
        <p className="mt-1 text-sm font-medium text-brand-300">{member.role}</p>
        {member.focus && <p className="mt-0.5 text-sm text-white/70">{member.focus}</p>}
        <span
          className={cn(
            "mt-4 block h-0.5 w-10 bg-brand-500 transition-all duration-500 group-hover:w-24"
          )}
        />
      </div>
    </article>
  );
}

/** Compact card for the wider team. */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group text-center">
      <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-mist-100">
        {member.photo && (
          <Image
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw"
            className="object-cover object-top grayscale-[20%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
          />
        )}
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-ink-900">{member.name}</h3>
      <p className="text-sm text-ink-600">{member.role}</p>
    </article>
  );
}

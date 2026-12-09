"use client";

import Card from "@/components/ui/Card";
import type { ExperienceEntry } from "@/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

function formatMonth(value: string) {
  const { year, month } = parseMonth(value);
  return `${MONTHS[month - 1]} ${year}`;
}

// Counts both the start and end month, the same way LinkedIn does.
function formatDuration(startDate: string, endDate?: string) {
  const start = parseMonth(startDate);
  const now = new Date();
  const end = endDate ? parseMonth(endDate) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  const total = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

interface ExperienceCardProps {
  experience: ExperienceEntry;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <Card className="relative p-6 pl-9 hover:border-white/20 sm:p-8 sm:pl-10">
      <span className="absolute left-0 top-9 h-3 w-3 -translate-x-[9px] rounded-full border border-[color:var(--background)] bg-[color:var(--accent)]" />
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
        {String(index + 1).padStart(2, "0")}
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{experience.company}</h3>
          <p className="mt-3 text-base text-[color:var(--foreground)]">
            {experience.title}
          </p>
          <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
            {experience.employmentType} · {experience.location}
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
            {formatMonth(experience.startDate)} - {experience.endDate ? formatMonth(experience.endDate) : "Present"}
          </p>
          <p className="mt-2 text-xs text-neutral-500" suppressHydrationWarning>
            {formatDuration(experience.startDate, experience.endDate)}
          </p>
        </div>

        <div>
          <div className="grid gap-4 border-y border-[color:var(--border)] py-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                Impact
              </p>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted-foreground)]">
                {experience.summary}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-[color:var(--border)] bg-white/[0.03] px-2.5 py-1 text-xs text-[color:var(--muted-foreground)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {experience.highlights.length > 0 && (
            <>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                Key achievements
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[color:var(--muted-foreground)]">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}

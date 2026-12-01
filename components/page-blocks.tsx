import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { VenuePhoto } from "@/components/venue-photo";
import { findDish, formatPrice } from "@/lib/menu";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/** Section shell for the inner pages. `flush` drops the top padding when the section above has the same background. */
export function Block({
  id,
  tone = "light",
  flush = false,
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  flush?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        tone === "dark" ? "bg-black text-cream" : "bg-ivory",
        flush ? "pb-[var(--section-y)]" : "lux-section",
        id && "scroll-mt-24",
        className,
      )}
    >
      <div className="lux-container">{children}</div>
    </section>
  );
}

/** Eyebrow label (a p, not a heading) and the section H2. */
export function BlockHeading({
  eyebrow,
  tone = "light",
  className,
  children,
}: {
  eyebrow: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <p className={cn("eyebrow", tone === "dark" ? "text-gold-highlight" : "text-gold-ink")}>{eyebrow}</p>
      <h2 className={cn("lux-h2 mt-4", tone === "dark" ? "text-ivory" : "text-ink")}>{children}</h2>
    </div>
  );
}

/** Body paragraphs. */
export function Prose({ tone = "light", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <div className={cn("prose-body space-y-5", tone === "dark" ? "text-cream/85" : "text-ink-soft", className)}>
      {children}
    </div>
  );
}

/** Buttons under a block. */
export function Actions({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mt-8 flex flex-wrap items-center gap-x-5 gap-y-3", className)}>{children}</div>;
}

/** Text on one side, a photo on the other. */
export function Split({
  photo,
  photoSide = "right",
  aspect = "tall",
  tone = "light",
  children,
}: {
  photo: Photo;
  photoSide?: "left" | "right";
  aspect?: "tall" | "photo";
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={cn(photoSide === "left" && "lg:order-2")}>{children}</div>
      <VenuePhoto
        photo={photo}
        aspect={aspect}
        sizes="(min-width: 1024px) 600px, 100vw"
        className={cn("w-full", photoSide === "left" && "lg:order-1", tone === "dark" && "lg:max-w-[34rem] lg:justify-self-end")}
      />
    </div>
  );
}

export type IconRow = { icon: LucideIcon; title: string; copy: ReactNode };

/** Icon rows, the same look as the homepage "Why The 90s Club" list, with H3 titles. */
export function IconRows({ items, className }: { items: readonly IconRow[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map(({ icon: Icon, title, copy }) => (
        <li key={title} className="flex gap-5 py-6">
          <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.4} />
          <div>
            <h3 className="font-heading text-[1.5rem] leading-tight text-ink">{title}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-7 text-ink-soft">{copy}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export type Card = { title: ReactNode; key: string; copy: ReactNode; photo?: Photo };

/** Cards in a grid. */
export function Cards({
  items,
  columns = 3,
  className,
}: {
  items: readonly Card[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-5",
        columns === 2 && "md:grid-cols-2",
        columns === 3 && "md:grid-cols-3",
        columns === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((card) => (
        <li key={card.key} className="lux-card flex flex-col border border-line bg-white p-7 sm:p-8">
          {card.photo ? (
            <VenuePhoto photo={card.photo} aspect="photo" sizes="(min-width: 768px) 380px, 100vw" className="-mx-1 mb-6" />
          ) : null}
          <h3 className="font-heading text-[1.5rem] leading-tight text-ink">{card.title}</h3>
          <div className="mt-2 text-[0.95rem] leading-7 text-ink-soft">{card.copy}</div>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps (the number is part of the H3 text). */
export function Steps({ items, className }: { items: readonly { title: string; copy: ReactNode }[]; className?: string }) {
  return (
    <ol className={cn("grid gap-x-10 gap-y-8 border-t border-line pt-8", items.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3", className)}>
      {items.map((step) => (
        <li key={step.title}>
          <h3 className="font-heading text-[1.5rem] leading-tight text-ink">{step.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-7 text-ink-soft">{step.copy}</p>
        </li>
      ))}
    </ol>
  );
}

/** Vertical timeline: a small step label on the left, the text on the right. */
export function Timeline({ items }: { items: readonly { title: string; copy: ReactNode }[] }) {
  return (
    <ol className="relative mt-12 max-w-3xl">
      {items.map((step, index) => (
        <li key={step.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 pb-10 last:pb-0 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8">
          <span className="pt-1.5 text-[0.7rem] tracking-[0.18em] text-gold-ink uppercase tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="border-l border-line pl-6 sm:pl-8">
            <h3 className="font-heading text-[1.5rem] leading-tight text-ink">{step.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-7 text-ink-soft">{step.copy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Stat tiles in one row, the same look as the homepage highlights strip. The H2 is for screen readers only. */
export function StatTiles({ heading, items }: { heading: string; items: readonly { value: string; label: string }[] }) {
  return (
    <section aria-labelledby="stat-tiles" className="border-b border-line bg-ivory">
      <h2 id="stat-tiles" className="sr-only">
        {heading}
      </h2>
      <ul
        className={cn(
          "lux-container grid grid-cols-2",
          items.length === 5 ? "sm:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-4",
        )}
      >
        {items.map(({ value, label }, index) => (
          <li
            key={label}
            className={cn(
              "flex flex-col items-center px-2 py-6 text-center sm:py-8 lg:border-l lg:border-line",
              index === 0 && "lg:border-l-0",
              items.length === 5 && index === 4 && "col-span-2 sm:col-span-1",
            )}
          >
            <p className="font-heading text-[1.3rem] leading-none font-medium whitespace-nowrap text-ink tabular-nums sm:text-[1.75rem]">
              {value}
            </p>
            <p className="mt-2 text-[0.62rem] tracking-[0.18em] text-ink-soft uppercase sm:text-[0.7rem] sm:tracking-[0.22em]">
              {label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A real table on wide screens; each row stacks into a card on phones (labels come from data-label). */
export function InfoTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <table className="mt-10 w-full text-left text-[0.95rem] leading-7 max-md:block">
      <caption className="sr-only">{caption}</caption>
      <thead className="max-md:hidden">
        <tr className="border-b border-ink/70">
          {columns.map((column) => (
            <th key={column} scope="col" className="py-3 pr-6 text-[0.7rem] font-medium tracking-[0.18em] text-gold-ink uppercase">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-line max-md:block max-md:py-4">
            {row.map((cell, index) =>
              index === 0 ? (
                <th key={index} scope="row" className="py-4 pr-6 align-top font-heading text-[1.35rem] leading-tight font-medium text-ink max-md:block max-md:py-1">
                  {cell}
                </th>
              ) : (
                <td
                  key={index}
                  data-label={columns[index]}
                  className="py-4 pr-6 align-top text-ink-soft max-md:block max-md:py-1 max-md:before:block max-md:before:text-[0.65rem] max-md:before:tracking-[0.18em] max-md:before:text-gold-ink max-md:before:uppercase max-md:before:content-[attr(data-label)]"
                >
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Dish lists in columns. Names and prices come from lib/menu.ts, so they never drift. */
export function DishColumns({ columns }: { columns: readonly { title: string; dishes: readonly string[] }[] }) {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-3">
      {columns.map((column) => (
        <div key={column.title}>
          <h3 className="font-heading text-[1.5rem] leading-tight text-ink">{column.title}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {column.dishes.map((name) => {
              const dish = findDish(name);
              return (
                <li key={dish.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-[0.95rem] text-ink">{dish.name}</span>
                  <span className="text-sm text-gold-ink tabular-nums">{formatPrice(dish.price)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Checklist with tick icons. */
export function Checklist({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item, index) => (
        <li key={index} className="flex gap-4 py-4 text-[0.95rem] leading-7 text-ink">
          <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-gold" strokeWidth={2} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

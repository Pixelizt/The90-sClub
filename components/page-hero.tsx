import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lede,
  photo,
  variant,
  breadcrumb,
  actions,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  photo: Photo;
  variant?: "banner";
  /** Current page name. Shows "Home › name" above the eyebrow. */
  breadcrumb?: string;
  /** Buttons under the lede. */
  actions?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <header className={variant === "banner"
      ? "relative flex min-h-[min(58vh,640px)] w-full items-end overflow-hidden bg-black text-ivory max-[640px]:min-h-[min(46vh,420px)]"
      : "relative flex min-h-[26rem] items-end overflow-hidden bg-black text-ivory lg:min-h-[34rem]"}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      <div className="lux-scrim-left absolute inset-0" />
      <div className="lux-container lux-on-photo relative z-10 pt-32 pb-14 lg:pt-40 lg:pb-20">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-x-2 text-[0.7rem] tracking-[0.18em] text-ivory/75 uppercase">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-gold-highlight hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-ivory/90">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        ) : null}
        <p className="eyebrow text-gold-highlight">
          {eyebrow.split(" · ").map((part, index, parts) =>
            index < parts.length - 1 ? (
              <Fragment key={part}>
                <span className="whitespace-nowrap">{part} ·</span>{" "}
              </Fragment>
            ) : (
              <span key={part} className="whitespace-nowrap">
                {part}
              </span>
            ),
          )}
        </p>
        <h1 className={cn("lux-h1 mt-5 max-w-[16ch] text-ivory", titleClassName)}>{title}</h1>
        <p className="prose-body mt-5 max-w-[56ch] text-ivory/90">{lede}</p>
        {actions ? <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
    </header>
  );
}

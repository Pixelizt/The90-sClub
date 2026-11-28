"use client";

import { MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { PillLink } from "@/components/pill";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { TopBar } from "@/components/top-bar";
import { links, phone, primaryNav, whatsappHref, whatsappMessages } from "@/lib/site";

const quickActions = [
  { href: links.directions, label: "Get directions", Icon: MapPin, external: true },
  { href: phone.href, label: `Call ${phone.display}`, Icon: Phone, external: false },
  { href: whatsappHref(whatsappMessages.visit), label: "WhatsApp", Icon: WhatsAppIcon, external: true },
  { href: links.instagram, label: "Instagram", Icon: InstagramIcon, external: true },
] as const;
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu when the route changes (state adjusted during render, not in an effect).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Pages without a dark hero get the light header from the top.
  const lightPage = pathname === "/menu" || pathname.startsWith("/blog/");
  const light = scrolled || open || lightPage;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {!light ? <TopBar /> : null}
      <div
        className={cn(
          "transition-colors duration-200 motion-reduce:transition-none",
          light ? "border-b border-line/80 bg-ivory/95 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="lux-container flex h-[4.25rem] items-center gap-5 lg:h-[4.75rem]">
          <Link href="/" className="shrink-0">
            <BrandLogo variant="metallic" alt="The 90s Club logo" className="h-10 lg:h-12" />
          </Link>

          <nav aria-label="Primary" className="ml-1 hidden items-center gap-x-6 min-[1180px]:flex">
            {primaryNav.map((item) => {
              const active = pathname === item.href.replace(/#.*$/, "") && !item.href.includes("#");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "nav-link text-[0.95rem]",
                    light
                      ? active
                        ? "text-gold-ink"
                        : "text-ink hover:text-gold-ink"
                      : active
                        ? "text-gold-highlight"
                        : "text-ivory/95 hover:text-gold-highlight",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ul className="ml-auto hidden items-center gap-2.5 min-[1180px]:flex">
            {quickActions.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={external ? `${label} (opens in a new tab)` : label}
                  title={label}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border transition-colors",
                    light
                      ? "border-ink/25 text-ink hover:border-gold hover:bg-gold hover:text-black"
                      : "border-ivory/40 text-ivory hover:border-gold hover:bg-gold hover:text-black",
                  )}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={cn(
              "ml-auto inline-flex size-11 items-center justify-center rounded-full min-[1180px]:hidden",
              light ? "text-ink hover:bg-black/5" : "text-ivory hover:bg-white/10",
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="h-[calc(100dvh-4.25rem)] overflow-y-auto bg-ivory text-ink lg:h-[calc(100dvh-4.75rem)]"
        >
          <nav aria-label="Mobile" className="lux-container flex flex-col pt-4 pb-10">
            {primaryNav.map((item) => {
              const active = pathname === item.href.replace(/#.*$/, "") && !item.href.includes("#");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b border-line py-3.5 font-heading text-[clamp(1.75rem,6vw,2.15rem)] leading-none font-medium",
                    active && "italic text-gold-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <a href={phone.href} className="mt-8 inline-flex items-center gap-2 text-base tabular-nums">
              <Phone aria-hidden="true" className="size-4" />
              {phone.display}
            </a>
            <PillLink href={whatsappHref(whatsappMessages.book)} tone="gold" className="mt-5 w-fit" external>
              Book a Table
            </PillLink>
            <p className="mt-8 text-sm leading-6 text-ink-soft">Millennium Plaza, Hebbagodi, Hosur Road</p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

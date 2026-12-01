"use client";

import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { PillLink } from "@/components/pill";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { TopBar } from "@/components/top-bar";
import { links, phone, primaryNav, whatsappHref, whatsappMessages, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";

const quickActions = [
  { href: links.directions, label: "Get directions", Icon: MapPin, external: true },
  { href: phone.href, label: `Call ${phone.display}`, Icon: Phone, external: false },
  { href: whatsappHref(whatsappMessages.visit), label: "WhatsApp", Icon: WhatsAppIcon, external: true },
  { href: links.instagram, label: "Instagram", Icon: InstagramIcon, external: true },
] as const;

/** A link is the current page only when it has no #fragment and matches the path. */
function isCurrent(pathname: string, href: string) {
  return !href.includes("#") && pathname === href;
}

function navTone(light: boolean, active: boolean) {
  if (light) return active ? "text-gold-ink" : "text-ink hover:text-gold-ink";
  return active ? "text-gold-highlight" : "text-ivory/95 hover:text-gold-highlight";
}

/** Desktop dropdown: the parent stays a link, the chevron button opens the list (hover, click or keyboard). */
function NavDropdown({
  item,
  light,
  pathname,
  open,
  onOpenChange,
}: {
  item: NavItem;
  light: boolean;
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const children = item.children ?? [];
  const panelId = `nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const active = isCurrent(pathname, item.href) || children.some((child) => isCurrent(pathname, child.href));

  return (
    <div
      ref={wrapper}
      className="relative flex items-center"
      onPointerEnter={(event) => event.pointerType === "mouse" && onOpenChange(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && onOpenChange(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          onOpenChange(false);
          button.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget as Node | null)) onOpenChange(false);
      }}
    >
      <Link
        href={item.href}
        aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
        className={cn("nav-link text-[0.95rem]", navTone(light, active))}
      >
        {item.label}
      </Link>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${item.label}: more pages`}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "ml-0.5 inline-flex size-7 items-center justify-center rounded-full transition-colors",
          light ? "text-ink hover:text-gold-ink" : "text-ivory/95 hover:text-gold-highlight",
        )}
      >
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.8}
          className={cn("size-3.5 transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")}
        />
      </button>
      <div id={panelId} hidden={!open} className="absolute top-full left-1/2 z-10 -translate-x-1/2 pt-3">
        <ul className="min-w-[15.5rem] rounded-[var(--radius-card)] border border-line bg-ivory p-2 text-ink shadow-[var(--shadow-card)]">
          {children.map((child) => {
            const current = isCurrent(pathname, child.href);
            return (
              <li key={child.label}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    "block rounded-md px-4 py-2.5 text-[0.95rem] leading-snug whitespace-nowrap transition-colors hover:bg-cream/60 hover:text-gold-ink",
                    current && "text-gold-ink",
                  )}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu and any dropdown when the route changes (state adjusted during render, not in an effect).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
    setOpenMenu(null);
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
            {primaryNav.map((item) =>
              item.children ? (
                <NavDropdown
                  key={item.label}
                  item={item}
                  light={light}
                  pathname={pathname}
                  open={openMenu === item.label}
                  onOpenChange={(next) => setOpenMenu((current) => (next ? item.label : current === item.label ? null : current))}
                />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className={cn("nav-link text-[0.95rem]", navTone(light, isCurrent(pathname, item.href)))}
                >
                  {item.label}
                </Link>
              ),
            )}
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
              const active = isCurrent(pathname, item.href);
              return (
                <div key={item.label} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block py-3.5 font-heading text-[clamp(1.75rem,6vw,2.15rem)] leading-none font-medium",
                      active && "italic text-gold-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="-mt-1 pb-3 pl-4">
                      {item.children.map((child) => {
                        const current = isCurrent(pathname, child.href);
                        return (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              aria-current={current ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={cn("block py-2 text-base text-ink-soft hover:text-gold-ink", current && "text-gold-ink")}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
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

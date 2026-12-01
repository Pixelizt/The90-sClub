import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MapEmbed({
  className,
  title = "Map search for The 90s Club at Millennium Plaza, Hebbagodi, Electronic City",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <iframe
      title={title}
      src={links.mapsEmbed}
      className={cn("h-72 w-full border border-line bg-charcoal", className)}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

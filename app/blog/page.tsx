import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { formatPostDate, minutesToRead, publishedPosts } from "@/lib/posts";
import { seo } from "@/lib/seo";

export const metadata = pageMetadata(seo.blog);

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="The 90s Club blog"
        title="Notes from the taproom"
        lede="Guides to the Kerala kitchen, Flying Fox pints and planning a visit to The 90s Club, Millennium Plaza, Hebbagodi, Electronic City."
        photo={{ ...photos.logoWall, src: photos.logoWall.src.replace("/photos/", "/photos/blog/") }}
        variant="banner"
      />

      <section className="lux-section bg-ivory">
        <div className="lux-container">
          <p className="eyebrow text-gold-ink">01 — Latest posts</p>
          <h2 className="lux-h2 mt-4 text-ink">
            From the <em>blog</em>
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="lux-photo relative aspect-[16/9]">
                    <Image
                      src={post.cover.src}
                      alt={post.cover.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={post.cover.position ? { objectPosition: post.cover.position } : undefined}
                    />
                  </div>
                  <p className="mt-5 text-[0.7rem] tracking-[0.18em] text-gold-ink uppercase">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    {" · "}
                    {minutesToRead(post)} min read
                  </p>
                  <h3 className="mt-2 font-heading text-[1.45rem] leading-tight text-ink group-hover:text-gold-ink">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">{post.description}</p>
                  <span className="pill-sm pill-gold mt-5 inline-flex">Read more</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

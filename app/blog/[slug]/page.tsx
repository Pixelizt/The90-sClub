import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ClosingBand } from "@/components/closing-band";
import { JsonLd } from "@/components/json-ld";
import { PostBody } from "@/components/post-body";
import { TextLink } from "@/components/text-link";
import { pageMetadata } from "@/lib/metadata";
import { formatPostDate, getPublishedPost, publishedPosts } from "@/lib/posts";
import { hours } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) return {};

  const base = pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  const image = { url: post.cover.src, alt: post.cover.alt };

  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, images: [image] },
    twitter: { ...base.twitter, images: [image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) notFound();

  const url = `${getSiteUrl()}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: `${getSiteUrl()}${post.cover.src}`,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "The 90s Club" },
          publisher: { "@id": `${getSiteUrl()}/#restaurant` },
        }}
      />

      <article className="bg-ivory">
        <header className="relative flex min-h-[min(58vh,640px)] w-full items-end overflow-hidden bg-black text-ivory max-[640px]:min-h-[min(46vh,420px)]">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={post.cover.position ? { objectPosition: post.cover.position } : undefined}
          />
          <div className="lux-scrim-banner absolute inset-0" />
          <div className="lux-container lux-on-photo relative z-10 pt-32 pb-10 lg:pb-14">
            <p className="eyebrow text-gold-highlight">
              <TextLink href="/blog" tone="onDark">Blog</TextLink> · <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
            <h1 className="lux-h2 mt-5 max-w-[30ch] text-ivory">{post.title}</h1>
          </div>
        </header>

        <div className="lux-container lux-section">
          <div className="mx-auto max-w-[68ch]">
            <p className="prose-body mb-10 text-ink-soft">{post.description}</p>
            <PostBody blocks={post.body} />
          </div>
        </div>
      </article>

      <ClosingBand eyebrow="Book a Table" title={<>Kerala plates, <em>Flying Fox</em> pints</>}>
        <p>Open daily {hours.short}. Book a table on WhatsApp, or walk in and ask what is pouring.</p>
      </ClosingBand>
    </>
  );
}

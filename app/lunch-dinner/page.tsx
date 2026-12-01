import { Clock, Snowflake, TrainFront, UtensilsCrossed } from "lucide-react";

import { ClosingBand } from "@/components/closing-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { Actions, Block, BlockHeading, Cards, IconRows, InfoTable, Prose, Split, StatTiles } from "@/components/page-blocks";
import { PageHero } from "@/components/page-hero";
import { PillLink } from "@/components/pill";
import { TextLink } from "@/components/text-link";
import { VenuePhoto } from "@/components/venue-photo";
import { lunchDinnerFaqs } from "@/lib/faq";
import { dishHref, findDish, formatPrice } from "@/lib/menu";
import { pageMetadata } from "@/lib/metadata";
import { photos, stockDishes } from "@/lib/photos";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/schema";
import { seo } from "@/lib/seo";
import { links, phone, rating, whatsappHref, whatsappMessages } from "@/lib/site";

export const metadata = pageMetadata(seo.lunchDinner);

const title = "Lunch and Dinner in Electronic City";

const bookWhatsApp = whatsappHref(whatsappMessages.book);

/** Menu price, read from lib/menu.ts so the copy never drifts from the card. */
const price = (name: string) => formatPrice(findDish(name).price);

const firstVisit = [
  { name: "Prawns Ghee Roast", note: "Prawns in a rich red masala roasted in ghee. A signature plate." },
  { name: "Chicken Stew", note: "A mild, coconut-milk stew. A signature plate and a good choice if you don't want heat." },
  { name: "Prawns Pepper Fry", note: "Prawns tossed with black pepper and curry leaves. A signature plate." },
  { name: "Kerala Style Chicken Biryani", note: "The plate most tables order at least once." },
  { name: "Coconut Fish Curry", note: "Fish in a coconut gravy, best with steamed rice." },
] as const;

/*
 * Copy is final (SEO handover C3). Lines marked [VERIFY] or [CONDITIONAL] stay out until the client answers.
 * Shown with the handover's fallback: LD-06 "Prices as on the menu." in place of the tax line (Q9).
 * Hidden now: LD-07 family meals section (Q5), FAQ "Are children welcome?" (Q5).
 */
export default function LunchDinnerPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(title, seo.lunchDinner.path, seo.lunchDinner.description)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Lunch & Dinner", path: seo.lunchDinner.path }])} />
      <JsonLd data={faqPageJsonLd(lunchDinnerFaqs)} />

      {/* LD-01 Hero */}
      <PageHero
        breadcrumb="Lunch & Dinner"
        eyebrow="Open daily · 12 PM to 12 AM"
        title={title}
        lede="Looking for lunch restaurants in Electronic City that also work for dinner? The 90s Club is a retro taproom and Kerala kitchen on the top floor of Millennium Plaza, Hosur Road, Hebbagodi. Come for a biryani lunch at noon or a long dinner with friends, in a fully AC indoor room with parking on site."
        photo={photos.foodSpread}
        actions={
          <>
            <PillLink href={bookWhatsApp} tone="solid" external>
              Book a table
            </PillLink>
            <PillLink href="/menu" tone="outlineLight">
              See the menu
            </PillLink>
          </>
        }
      />

      {/* LD-02 At a glance */}
      <StatTiles
        heading="At a glance"
        items={[
          { value: "12 PM", label: "lunch starts, every day" },
          { value: "12 AM", label: "last orders close, every day" },
          { value: "₹400 to ₹1,000", label: "for two, depending on what you order" },
          { value: "Veg & Non-Veg", label: "Kerala, North Indian and Chinese" },
        ]}
      />

      {/* LD-02b Why eat here */}
      <Block>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <BlockHeading eyebrow="01 — Why Eat Here">
            Why come to <span className="whitespace-nowrap">The 90s Club</span> <em>for a meal</em>
          </BlockHeading>
          <div>
            <IconRows
              items={[
                {
                  icon: UtensilsCrossed,
                  title: "Real Kerala cooking",
                  copy: "Kerala biryani, coconut fish curry, ghee roasts and naadan chicken curry, plus North Indian and Chinese for everyone else at the table.",
                },
                {
                  icon: Clock,
                  title: "Open all day",
                  copy: "From 12 PM to 12 AM, seven days a week. Lunch, a late lunch, an early dinner or a late one.",
                },
                {
                  icon: Snowflake,
                  title: "Comfortable in any weather",
                  copy: "An indoor, fully AC room on the top floor. No heat, no rain, no dust.",
                },
                {
                  icon: TrainFront,
                  title: "Easy parking and metro",
                  copy: "Parking on site at Millennium Plaza, and Biocon Hebbagodi metro close by.",
                },
              ]}
            />
            <p className="mt-6 text-[0.95rem] leading-7 text-ink-soft">
              Rated {rating.value} on {rating.source} by our guests. <TextLink href="/#reviews">Read the reviews</TextLink>.
            </p>
          </div>
        </div>
      </Block>

      {/* LD-03 Lunch */}
      <Block flush>
        <Split photo={photos.biryani}>
          <BlockHeading eyebrow="02 — Lunch">
            Lunch in <em>Electronic City</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              We open at 12 PM every day, so lunch here is easy to fit around work or a weekend errand. The room is
              calmer at lunchtime, the AC is on, and the kitchen is ready from the first order.
            </p>
            <p>
              Most lunch tables start with a Kerala Style Chicken Biryani ({price("Kerala Style Chicken Biryani")}) or a
              Naadan Chicken Curry ({price("Naadan Chicken Curry")}) with steamed rice. If you like seafood, the Coconut
              Fish Curry ({price("Coconut Fish Curry")}) is a favourite. For vegetarians, Paneer Butter Masala (
              {price("Paneer Butter Masala")}) and Dal Tadka ({price("Dal Tadka")}) with Jeera Rice ({price("Jeera Rice")})
              make a full meal.
            </p>
            <p>
              Lunch is also the best time to try the Kerala side of the menu for the first time, when the room is quiet
              and you can ask the team what&apos;s good today. Short on time? Tell us when you order, and we&apos;ll keep it
              quick. Coming as a team? See <TextLink href="/corporate-team-dining">team lunches</TextLink>.
            </p>
          </Prose>
          <Actions>
            <PillLink href={bookWhatsApp} tone="gold" external>
              Book a lunch table
            </PillLink>
          </Actions>
        </Split>
      </Block>

      {/* LD-03b Lunch ideas */}
      <Block flush>
        <BlockHeading eyebrow="03 — Lunch Ideas">
          What to order <em>for lunch</em>
        </BlockHeading>
        <Cards
          columns={4}
          className="mt-10"
          items={[
            {
              key: "quick",
              title: "The quick lunch",
              copy: `Kerala Style Chicken Biryani on its own. One plate, full meal, about ${price("Kerala Style Chicken Biryani")}.`,
            },
            {
              key: "kerala",
              title: "The Kerala lunch",
              copy: "Naadan Chicken Curry or Coconut Fish Curry with steamed rice. Spicy, homely and filling.",
            },
            {
              key: "veg",
              title: "The veg lunch",
              copy: "Paneer Butter Masala or Kadai Paneer with Jeera Rice, and a Dal Tadka to share.",
            },
            {
              key: "chinese",
              title: "The Chinese lunch",
              copy: "Chicken or Veg Fried Rice with a Chilli Chicken or Gobi Manchurian on the side.",
            },
          ]}
        />
      </Block>

      {/* LD-04 Dinner */}
      <Block flush>
        <Split photo={photos.booth} photoSide="left">
          <BlockHeading eyebrow="04 — Dinner">
            Dinner places in <em>Electronic City</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              Dinner at The 90s Club is a longer, louder meal. The neon comes on, the 90s playlist fills the room, and
              tables order starters to share before the mains. We serve dinner until 12 AM every day, and till 1 AM on
              event nights.
            </p>
            <p>
              Start with Chicken 65 ({price("Chicken 65")}), Chilli Fish ({price("Chilli Fish")}) or Prawns Pepper Fry (
              {price("Prawns Pepper Fry")}). Add a Prawns Ghee Roast ({price("Prawns Ghee Roast")}) or a Chicken Ghee
              Roast ({price("Chicken Ghee Roast")}) from the Kerala side. Finish with a biryani for the table.
              Vegetarians can start with Dragon Paneer ({price("Dragon Paneer")}) or Crispy Corn ({price("Crispy Corn")})
              and move on to Kadai Paneer ({price("Kadai Paneer")}).
            </p>
            <p>
              With dinner, try a Flying Fox craft beer on tap or a cocktail from the bar. Thursday to Saturday are the
              busy nights, so book ahead.
            </p>
          </Prose>
          <Actions>
            <PillLink href={bookWhatsApp} tone="gold" external>
              Book a dinner table
            </PillLink>
          </Actions>
        </Split>
      </Block>

      {/* LD-04b Dinner for every plan */}
      <Block flush>
        <BlockHeading eyebrow="05 — Dinner Plans">
          Dinner for every <em>kind of evening</em>
        </BlockHeading>
        <Cards
          columns={3}
          className="mt-10"
          items={[
            {
              key: "after-work",
              title: "After-work dinner",
              copy: "Come straight from the office on Hosur Road. Order a Chicken 65 and a pint, then a biryani, and be home at a sensible hour.",
            },
            {
              key: "friends",
              title: "Dinner with friends",
              copy: "Book a booth, share four or five starters, and let the 90s playlist do the rest. Weekend tables fill up, so message us first.",
            },
            {
              key: "two",
              title: "Dinner for two",
              copy: "Ask for a quieter table, share a Prawns Ghee Roast and a Coconut Fish Curry, and pick a cocktail. Early in the week is calmer.",
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Planning a birthday or anniversary dinner? See <TextLink href="/celebrations">celebrations</TextLink>.
        </p>
      </Block>

      {/* LD-05 Three kitchens, one menu */}
      <Block flush>
        <BlockHeading eyebrow="06 — The Menu">
          Kerala, North Indian and Chinese <em>on one menu</em>
        </BlockHeading>
        <Cards
          columns={3}
          className="mt-10"
          items={[
            {
              key: "kerala",
              title: "Kerala plates",
              photo: stockDishes.coconutFishCurry,
              copy: (
                <>
                  <p>
                    The heart of the kitchen. Kerala biryani, coconut fish curry, naadan chicken curry, ghee roasts and
                    chicken stew, cooked Kerala style.
                  </p>
                  <p className="mt-3">
                    <TextLink href="/kerala-food">Kerala food</TextLink>
                  </p>
                </>
              ),
            },
            {
              key: "north",
              title: "North Indian curries",
              photo: stockDishes.naadanChickenCurry,
              copy: `Butter Chicken (${price("Butter Chicken")}), Kadai Chicken (${price("Kadai Chicken")}), Paneer Butter Masala and Dal Tadka, with steamed or jeera rice.`,
            },
            {
              key: "chinese",
              title: "Chinese special",
              photo: photos.chilliChicken,
              copy: "Noodles and fried rice from ₹269 to ₹339, in veg, egg and chicken, classic or Schezwan.",
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Want to see every dish and price? Open the <TextLink href="/menu">full menu</TextLink>.
        </p>
        <Actions>
          <PillLink href="/menu" tone="gold">
            Open the full menu
          </PillLink>
        </Actions>
      </Block>

      {/* LD-05b First visit picks */}
      <Block flush>
        <BlockHeading eyebrow="07 — First Visit">
          First time here? <em>Start with these</em>
        </BlockHeading>
        <ol className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
          {firstVisit.map((pick, index) => (
            <li key={pick.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
              <span className="pt-1 font-heading text-[1.5rem] leading-none text-gold-ink tabular-nums">{index + 1}.</span>
              <div>
                <h3 className="flex flex-wrap items-baseline gap-x-3 font-heading text-[1.5rem] leading-tight text-ink">
                  <TextLink href={dishHref(pick.name)}>{pick.name}</TextLink>
                  <span className="text-sm font-normal text-gold-ink tabular-nums">· {price(pick.name)}</span>
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-7 text-ink-soft">{pick.note}</p>
              </div>
            </li>
          ))}
        </ol>
        <Actions>
          <PillLink href="/menu" tone="gold">
            See all dishes
          </PillLink>
        </Actions>
      </Block>

      {/* LD-06 What it costs */}
      <Block flush>
        <BlockHeading eyebrow="08 — Prices">
          What lunch or <em>dinner costs</em>
        </BlockHeading>
        <Prose className="mt-6">
          <p>
            About ₹400 to ₹1,000 for two, depending on what you order. Starters run ₹229 to ₹359 and Kerala mains ₹249
            to ₹389. Rice and noodles start at {price("Steamed Rice")} for steamed rice.
          </p>
        </Prose>
        <InfoTable
          caption="What a meal usually costs"
          columns={["Meal", "Order and cost"]}
          rows={[
            ["Quick lunch for one", "One biryani or a curry with rice, about ₹350 to ₹550."],
            ["Lunch for two", "One starter and two mains, about ₹750 to ₹1,150."],
            ["Dinner for four", "Two starters, two mains and rice, about ₹1,250 to ₹1,850 before drinks."],
          ]}
        />
        <p className="prose-body mt-6 text-ink-soft">
          {/* [VERIFY Q9] "Menu prices are before taxes." replaced by the handover fallback until the client confirms GST. */}
          Prices as on the menu. Drinks are extra. The ₹999 Bucket Beer Combo adds a beer bucket with one veg and one
          non-veg starter.
        </p>
      </Block>

      {/*
        LD-07 Family meals [CONDITIONAL: hidden until Q5]. If the client confirms children are welcome, add:
        H2 "Family meals in Electronic City", the copy from handover LD-07, and a "Book a family table" WhatsApp button.
      */}

      {/* LD-08 The room */}
      <Block tone="dark">
        <BlockHeading eyebrow="09 — The Room" tone="dark">
          An indoor room <em>on the top floor</em>
        </BlockHeading>
        <Prose tone="dark" className="mt-6">
          <p>
            The 90s Club sits on the top floor of Millennium Plaza. It is a fully enclosed, air-conditioned indoor room,
            not an open-air rooftop, so lunch on a hot afternoon or dinner on a rainy night is just as comfortable.
            Inside you&apos;ll find booth seating under hanging bulbs, high tables by the lit logo bar, and a music corner
            with a boombox-print DJ booth and a disco-ball mural.
          </p>
          <p>
            The look is pure 90s: neon lines on the ceiling, a backlit logo wall, a neon sign of two clinking beer
            bottles and cassette-wall art. It is a restaurant and a taproom in one room, so you can come for a quiet
            plate of biryani at lunch and come back for a pint and starters at night.
          </p>
        </Prose>
        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {[photos.booth, photos.interiorNeon, photos.boombox].map((photo) => (
            <li key={photo.src}>
              <VenuePhoto photo={photo} aspect="tall" sizes="(min-width: 640px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
        <Actions>
          <PillLink href="/#gallery" tone="solid">
            See the gallery
          </PillLink>
        </Actions>
      </Block>

      {/* LD-09 Getting here */}
      <Block>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <BlockHeading eyebrow="10 — Getting Here">
              Getting here for <em>lunch or dinner</em>
            </BlockHeading>
            <Prose className="mt-6">
              <p>
                Millennium Plaza, 396/48 Hosur Road, Dadi Reddy Layout, Veerasandra, Hebbagodi, Electronic City,
                Bengaluru 560100. We&apos;re on the top floor.
              </p>
              <p>
                We&apos;re a short drive from Electronic City Phase 1 and Phase 2, Hebbagodi, Huskur Gate and Bommasandra.
                By metro, get off at Biocon Hebbagodi on the Namma Metro Yellow Line. By car or bike, park on site at the
                plaza.
              </p>
              <p>
                Look for The 90s Club Taproom and Kitchen signboard at Millennium Plaza, then take the lift to the top
                floor. If you get lost, call or WhatsApp {phone.display} and we&apos;ll guide you in.
              </p>
            </Prose>
            <Actions>
              <PillLink href={links.directions} tone="gold" external>
                Get directions
              </PillLink>
              <PillLink href={phone.href} tone="outline">
                Call
              </PillLink>
              <TextLink href="/visit" className="text-[0.95rem]">
                Directions and parking
              </TextLink>
            </Actions>
          </div>
          <MapEmbed
            title="Map showing The 90s Club at Millennium Plaza, Hosur Road, Hebbagodi, Electronic City"
            className="min-h-[22rem] rounded-[var(--radius-photo)] lg:h-full"
          />
        </div>
      </Block>

      {/* LD-10 FAQ */}
      <Block flush>
        <FaqList
          items={lunchDinnerFaqs}
          eyebrow="11 — FAQ"
          heading={
            <>
              Lunch and dinner <em>questions</em>
            </>
          }
        />
      </Block>

      {/* LD-11 Closing band */}
      <ClosingBand
        eyebrow="12 — Book a Table"
        title={
          <>
            Lunch at noon, <em>dinner till midnight</em>
          </>
        }
      >
        <p>
          Book a table on WhatsApp, or just walk in. The kitchen is open from 12 PM to 12 AM, every day. Lunch with a
          colleague, dinner with friends or a late plate of biryani after a long shift, there&apos;s a table for you on
          the top floor of Millennium Plaza.
        </p>
      </ClosingBand>
    </>
  );
}

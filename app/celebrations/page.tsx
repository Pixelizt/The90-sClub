import { Disc3, MapPin, Snowflake, UtensilsCrossed } from "lucide-react";

import { ClosingBand } from "@/components/closing-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import {
  Actions,
  Block,
  BlockHeading,
  Cards,
  DishColumns,
  IconRows,
  InfoTable,
  Prose,
  Split,
  Steps,
  Timeline,
} from "@/components/page-blocks";
import { PageHero } from "@/components/page-hero";
import { PartyEnquiryForm } from "@/components/party-enquiry-form";
import { PillLink } from "@/components/pill";
import { TextLink } from "@/components/text-link";
import { VenuePhoto } from "@/components/venue-photo";
import { celebrationFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/schema";
import { seo } from "@/lib/seo";
import { links, whatsappHref, whatsappMessages } from "@/lib/site";

export const metadata = pageMetadata(seo.celebrations);

const title = "Birthday Celebrations in Electronic City at a Retro Pub";

const groupWhatsApp = whatsappHref(whatsappMessages.group);

/*
 * Copy is final (SEO handover C1). Lines marked [VERIFY] stay out until the client answers.
 * Hidden now: CE-03b song request (Q8), CE-04 fixed packages (Q3), CE-05 private booking
 * (Q2, fallback line shown), CE-06 anniversary set-up (Q7), CE-10 children rule (Q5),
 * FAQ "Can we bring our own cake?" (Q7). Hero photo waits for a real party photo (Q1).
 */
export default function CelebrationsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(title, seo.celebrations.path, seo.celebrations.description)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Celebrations", path: seo.celebrations.path }])} />
      <JsonLd data={faqPageJsonLd(celebrationFaqs)} />

      {/* CE-01 Hero */}
      <PageHero
        breadcrumb="Celebrations"
        eyebrow="Birthdays · Anniversaries · Farewells"
        title={title}
        titleClassName="max-w-[20ch]"
        lede="Looking for birthday celebration places in Electronic City? The 90s Club is a retro pub and Kerala kitchen on the top floor of Millennium Plaza, Hebbagodi. Book reserved tables, order group menus for the table, and celebrate to the music you grew up on in a fully AC indoor room."
        photo={photos.foodSpread}
        actions={
          <>
            <PillLink href="#party-form" tone="solid">
              Plan your celebration
            </PillLink>
            <PillLink href={groupWhatsApp} tone="outlineLight" external>
              WhatsApp us
            </PillLink>
          </>
        }
      />

      {/* CE-02 Why celebrate here */}
      <Block>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <BlockHeading eyebrow="01 — Why Here">
            Why celebrate at <em>The 90s Club</em>
          </BlockHeading>
          <IconRows
            items={[
              {
                icon: Disc3,
                title: "A room with a theme",
                copy: "Neon lights, a boombox-print DJ booth, a disco-ball mural and 90s music all night. The room does half the decorating for you.",
              },
              {
                icon: UtensilsCrossed,
                title: "Food everyone shares",
                copy: "Kerala biryani, ghee roasts, seafood and Chinese starters, with veg starters and North Indian curries for vegetarian friends.",
              },
              {
                icon: Snowflake,
                title: "Indoors, AC, on the top floor",
                copy: "An indoor rooftop room, fully enclosed and air-conditioned. Rain or heat, the party goes on.",
              },
              {
                icon: MapPin,
                title: "Easy to reach and park",
                copy: "Millennium Plaza on Hosur Road, with parking on site and Biocon Hebbagodi metro nearby.",
              },
            ]}
          />
        </div>
      </Block>

      {/* CE-02b Why a 90s party works */}
      <Block tone="dark">
        <Split photo={photos.boombox} tone="dark">
          <BlockHeading eyebrow="02 — The Theme" tone="dark">
            A party theme <em>everyone already knows</em>
          </BlockHeading>
          <Prose tone="dark" className="mt-6">
            <p>
              Most of your friends grew up on the same cassettes, cartoons and cricket matches. That is why a 90s party
              works. You don&apos;t need to plan a theme, buy props or explain a dress code. The room, the music and the
              memories do it for you.
            </p>
            <p>
              Turning 30? Turning 40? Celebrating with school friends you met in 1998? The 90s Club was opened in
              February 2026 by two friends, Akhil Kumar and Sathish, to bring back that feeling, with Kerala food from
              the kitchen and Flying Fox craft beer on tap. If you want birthday party pubs in Bangalore with a real
              theme, this one is built around a single decade.
            </p>
          </Prose>
          <p className="mt-6 text-[0.95rem]">
            <TextLink href="/#story" tone="onDark">
              Our story
            </TextLink>
          </p>
        </Split>
      </Block>

      {/* CE-03 Birthday parties */}
      <Block>
        <Split
          photo={{
            ...photos.booth,
            alt: "Booth seating under hanging bulbs, set for a birthday group at The 90s Club",
          }}
        >
          <BlockHeading eyebrow="03 — Birthdays">
            Birthday parties in <em>Electronic City</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              A birthday at The 90s Club starts with a reserved table and ends with everyone singing along to a song
              from 1996. Tell us the date, the headcount and the time, and the team sets up your tables and suggests a
              group menu.
            </p>
            <p>
              Birthday dinners are what we do most, along with team lunches. Groups order platters of Chicken 65,
              Chilli Fish and Dragon Paneer for the table, a round of Kerala Style Chicken Biryani, and buckets from the
              bar. The ₹999 Bucket Beer Combo gives you a beer bucket with one veg and one non-veg starter.
            </p>
            <p>On event nights, such as birthdays and special celebrations, the taproom stays open till 1 AM.</p>
          </Prose>
          <Actions>
            <PillLink href="#party-form" tone="gold">
              Plan a birthday
            </PillLink>
          </Actions>
        </Split>
      </Block>

      {/* CE-03b How a party night goes */}
      <Block flush>
        <BlockHeading eyebrow="04 — The Night">
          What a birthday night <em>looks like here</em>
        </BlockHeading>
        <Timeline
          items={[
            {
              title: "You arrive",
              copy: "Park at Millennium Plaza, take the lift to the top floor and walk into a room of neon lights, hanging bulbs and a disco-ball mural. Your tables are ready and set together, so no one is stuck at the far end.",
            },
            {
              title: "Starters hit the table",
              copy: "Most groups start with two or three platters to share. Chicken 65 and Chilli Fish go first, Dragon Paneer and Crispy Corn keep the vegetarians happy, and the first bucket arrives from the bar.",
            },
            {
              title: "The music takes over",
              // [VERIFY Q8] hidden: "Ask the team if the birthday person has a favourite song, and we'll try to play it."
              copy: "The playlist is pure 90s and early 2000s. Someone always knows every word.",
            },
            {
              title: "Cake, mains and the last song",
              copy: "Cut the cake, order a round of Kerala Style Chicken Biryani or a Naadan Chicken Curry with steamed rice, and stay as long as the night goes. We're open till 12 AM, and till 1 AM on event nights.",
            },
          ]}
        />
      </Block>

      {/* CE-04 Birthday packages */}
      <Block flush>
        <div className="lux-card border border-line bg-white px-7 py-10 sm:px-12 sm:py-14">
          <BlockHeading eyebrow="05 — Group Menus">
            Birthday packages and <em>group menus</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              Every party is different, so we build the menu around your group and your budget. Send us your headcount
              and budget on WhatsApp, and the team suggests a group menu with starters, mains and drinks.
            </p>
            <p>
              A simple way to plan: one starter platter for every three or four guests, one main per two guests, and a
              beer bucket or a round of cocktails for the table. Tell us how many guests are vegetarian, and we&apos;ll
              balance the order so nobody goes hungry.
            </p>
            {/* [VERIFY Q3] hidden: fixed birthday packages, price per head, what's included. */}
          </Prose>
          <Actions>
            <PillLink href={groupWhatsApp} tone="gold" external>
              Ask for a group menu
            </PillLink>
          </Actions>
        </div>
      </Block>

      {/* CE-05 Private and small parties */}
      <Block flush>
        <BlockHeading eyebrow="06 — Small & Private">
          Small parties and <em>private bookings</em>
        </BlockHeading>
        <Cards
          columns={2}
          className="mt-10"
          items={[
            {
              key: "small",
              title: "Small parties",
              copy: "Five friends or fifteen, reserved tables keep your group together. The kitchen can feed a table of twenty without fuss.",
            },
            {
              key: "private",
              title: "Private bookings",
              // [VERIFY Q2] Until the client confirms whole-venue or section bookings, the handover's fallback line is shown.
              copy: "For large groups, message us and we'll tell you the best night and table plan for your party.",
            },
          ]}
        />
        <Actions>
          <PillLink href="#party-form" tone="gold">
            Check your date
          </PillLink>
        </Actions>
      </Block>

      {/* CE-06 Anniversaries and date nights */}
      <Block flush>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <VenuePhoto
            photo={{ ...photos.foodSpread, alt: "Dinner and two cocktails on a table at The 90s Club, Electronic City" }}
            aspect="photo"
            sizes="(min-width: 1024px) 600px, 100vw"
          />
          <div>
            <BlockHeading eyebrow="07 — Anniversaries">
              Anniversaries and <em>date nights</em>
            </BlockHeading>
            <Prose className="mt-6">
              <p>
                Celebrating an anniversary in Electronic City? Ask for one of our quieter tables for two, order the
                Coconut Fish Curry and a Prawns Ghee Roast to share, and pick a cocktail from the bar. Come early in the
                week for a calmer room; Thursday to Saturday are the busy nights.
              </p>
              {/* [VERIFY Q7] hidden: anniversary set-up (cake, table decoration) and the charge. */}
            </Prose>
            <Actions>
              <PillLink href={whatsappHref(whatsappMessages.book)} tone="gold" external>
                Book a table for two
              </PillLink>
            </Actions>
          </div>
        </div>
      </Block>

      {/* CE-07 Farewells and get-togethers */}
      <Block flush>
        <BlockHeading eyebrow="08 — Farewells">
          Farewells, reunions and <em>get-togethers</em>
        </BlockHeading>
        <Cards
          columns={3}
          className="mt-10"
          items={[
            {
              key: "farewell",
              title: "Farewell parties",
              copy: "Send off a colleague or a classmate with good food, a bucket on the table and the songs you all know.",
            },
            {
              key: "reunions",
              title: "Reunions",
              copy: "School and college friends who grew up in the 90s will feel right at home.",
            },
            {
              key: "weekend",
              title: "Weekend get-togethers",
              copy: "A long evening with friends, from starters to the last song.",
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Planning an office farewell or team dinner? See{" "}
          <TextLink href="/corporate-team-dining">corporate and team dining</TextLink>.
        </p>
      </Block>

      {/* CE-08 Party food */}
      <Block flush>
        <BlockHeading eyebrow="09 — Party Food">
          What to order <em>for a party</em>
        </BlockHeading>
        <DishColumns
          columns={[
            {
              title: "Starters for the table",
              dishes: ["Chicken 65", "Chilli Fish", "Prawns Pepper Fry", "Dragon Paneer", "Crispy Corn", "Gobi Manchurian"],
            },
            {
              title: "Kerala mains",
              dishes: ["Kerala Style Chicken Biryani", "Naadan Chicken Curry", "Coconut Fish Curry", "Chicken Stew"],
            },
            {
              title: "Veg and Chinese",
              dishes: ["Paneer Butter Masala", "Kadai Paneer", "Dal Tadka", "Veg Fried Rice Classic", "Veg Noodles"],
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Drinks: Flying Fox craft beer on tap, cocktails, beer buckets and BOGO drinks. The drinks list is shared on
          request.
        </p>
        <Actions>
          <PillLink href="/menu" tone="gold">
            See the full menu
          </PillLink>
          <PillLink href="/kerala-food" tone="outline">
            Kerala specials
          </PillLink>
        </Actions>
      </Block>

      {/* CE-08b Plan by group size */}
      <Block flush>
        <BlockHeading eyebrow="10 — Group Size">
          Plan by <em>group size</em>
        </BlockHeading>
        <InfoTable
          caption="Table plans by group size"
          columns={["Group size", "What we suggest", "Good for"]}
          rows={[
            [
              "2 to 6 people",
              "A booth or a table near the music. Order 2 starters and 2 mains to share.",
              "Date nights, anniversaries and small birthday dinners.",
            ],
            [
              "7 to 20 people",
              "Joined tables in one area of the room. Order 4 to 6 starter platters, biryani for the table and a few buckets.",
              "Birthday parties, farewells and reunions.",
            ],
            [
              "20 people or more",
              "Message us first so the team can plan the space and the kitchen can prepare.",
              "Big birthdays, office parties and family get-togethers.",
            ],
          ]}
        />
        <p className="prose-body mt-6 text-ink-soft">
          The room has about 80 seats, so book early for Friday and Saturday nights.
        </p>
        <Actions>
          <PillLink href="#party-form" tone="gold">
            Tell us your headcount
          </PillLink>
        </Actions>
      </Block>

      {/* CE-08c Easy to reach */}
      <Block flush>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <BlockHeading eyebrow="11 — Getting Here">
              Easy to reach from across <em>Electronic City</em>
            </BlockHeading>
            <Prose className="mt-6">
              <p>
                The 90s Club is on Hosur Road, on the top floor of Millennium Plaza in Veerasandra, Hebbagodi. Guests
                come from Electronic City Phase 1 and Phase 2, Hebbagodi, Huskur Gate, Bommasandra and Anantha Nagar.
              </p>
              <p>
                Coming by metro? Biocon Hebbagodi station on the Namma Metro Yellow Line is close by. Driving? Parking is
                on site at the plaza. Share the location pin with your guests so everyone arrives at the same place.
              </p>
            </Prose>
            <Actions>
              <PillLink href={links.directions} tone="gold" external>
                Get directions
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

      {/* CE-09 Plan in 3 steps */}
      <Block flush>
        <BlockHeading eyebrow="12 — Enquiry">
          Plan your party <em>in 3 steps</em>
        </BlockHeading>
        <Steps
          className="mt-10"
          items={[
            {
              title: "1. Send your details",
              copy: "Date, headcount, time and occasion through the form, or on WhatsApp.",
            },
            {
              title: "2. Get a table plan",
              copy: "The team confirms your tables and suggests a group menu on WhatsApp.",
            },
            {
              title: "3. Celebrate",
              copy: "Arrive, park at the plaza, take the lift to the top floor, and start the party.",
            },
          ]}
        />
        <div id="party-form" className="mx-auto mt-12 max-w-2xl scroll-mt-28">
          <PartyEnquiryForm defaultOccasion="Birthday" />
        </div>
      </Block>

      {/* CE-10 Good to know */}
      <Block flush>
        <BlockHeading eyebrow="13 — Good to Know">
          Good to know <em>before you book</em>
        </BlockHeading>
        <Cards
          columns={4}
          className="mt-10"
          items={[
            { key: "seats", title: "Seats", copy: "About 80 seats in one fully AC room." },
            { key: "hours", title: "Hours", copy: "Open daily 12 PM to 12 AM. Event nights till 1 AM." },
            { key: "parking", title: "Parking", copy: "On site at Millennium Plaza." },
            {
              key: "age",
              title: "Age",
              // [VERIFY Q5] hidden: whether children are allowed with families, and until what time.
              copy: "Please drink responsibly. Legal drinking age applies.",
            },
          ]}
        />
      </Block>

      {/* CE-11 FAQ */}
      <Block flush>
        <FaqList
          items={celebrationFaqs}
          eyebrow="14 — FAQ"
          heading={
            <>
              Celebration <em>questions</em>
            </>
          }
        />
      </Block>

      {/* CE-12 Closing band */}
      <ClosingBand
        eyebrow="15 — Book a Table"
        title={
          <>
            Your birthday, <em>90s style</em>
          </>
        }
        whatsappMessage={whatsappMessages.group}
      >
        <p>Tell us the date and the headcount. We&apos;ll save the table, plan the food and queue up the music.</p>
      </ClosingBand>
    </>
  );
}

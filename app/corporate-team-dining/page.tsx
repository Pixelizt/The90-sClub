import { MapPin, Music, UsersRound, UtensilsCrossed } from "lucide-react";

import { ClosingBand } from "@/components/closing-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import {
  Actions,
  Block,
  BlockHeading,
  Cards,
  Checklist,
  DishColumns,
  IconRows,
  InfoTable,
  Prose,
  Split,
  StatTiles,
  Steps,
} from "@/components/page-blocks";
import { PageHero } from "@/components/page-hero";
import { PartyEnquiryForm } from "@/components/party-enquiry-form";
import { PillLink } from "@/components/pill";
import { TextLink } from "@/components/text-link";
import { VenuePhoto } from "@/components/venue-photo";
import { corporateFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/schema";
import { seo } from "@/lib/seo";
import { links, whatsappHref, whatsappMessages } from "@/lib/site";

export const metadata = pageMetadata(seo.corporate);

const title = "Corporate Party Venue in Electronic City for Teams";

const groupWhatsApp = whatsappHref(whatsappMessages.group);

/*
 * Copy is final (SEO handover C2). Lines marked [VERIFY] stay out until the client answers.
 * Shown with the handover's fallback: CO-05 set menus "Built around your budget" (Q4),
 * CO-08 without "Jain" (Q4), CO-08b without "a slide on the screen" (Q8).
 * Hidden now: CO-05 billing line (Q6), CO-07 client lunches card (Q8), FAQ "Do you give a GST invoice?" (Q6).
 * Hero photo waits for a real team-lunch photo (Q1).
 */
export default function CorporateTeamDiningPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(title, seo.corporate.path, seo.corporate.description)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Corporate & Team Dining", path: seo.corporate.path }])} />
      <JsonLd data={faqPageJsonLd(corporateFaqs)} />

      {/* CO-01 Hero */}
      <PageHero
        breadcrumb="Corporate & Team Dining"
        eyebrow="Team lunches · Office parties · Team dinners"
        title={title}
        titleClassName="max-w-[20ch]"
        lede="The 90s Club is a retro pub and Kerala kitchen on Hosur Road, on the top floor of Millennium Plaza in Hebbagodi. We host team lunches from 12 PM, office parties in the evening and team dinners for groups of up to 80, in one fully AC indoor room with parking on site."
        photo={photos.interiorNeon}
        actions={
          <>
            <PillLink href="#party-form" tone="solid">
              Plan a team booking
            </PillLink>
            <PillLink href={groupWhatsApp} tone="outlineLight" external>
              WhatsApp us
            </PillLink>
          </>
        }
      />

      {/* CO-02 Quick facts strip */}
      <StatTiles
        heading="Venue facts"
        items={[
          { value: "About 80", label: "seats in one room" },
          { value: "12 PM", label: "open for team lunches daily" },
          { value: "Fully AC", label: "indoor, top floor" },
          { value: "On site", label: "parking at the plaza" },
          { value: "Veg & Non-Veg", label: "menu for every team" },
        ]}
      />

      {/* CO-03 Why teams pick us */}
      <Block>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <BlockHeading eyebrow="01 — Why Teams">
            Why teams book <em>The 90s Club</em>
          </BlockHeading>
          <IconRows
            items={[
              {
                icon: MapPin,
                title: "Close to work",
                copy: "We're on Hosur Road in Hebbagodi, a short drive from the Electronic City Phase 1 and Phase 2 tech parks, with Biocon Hebbagodi metro nearby.",
              },
              {
                icon: UsersRound,
                title: "One room for the whole team",
                copy: "About 80 seats in a single, fully enclosed, air-conditioned room on the top floor. No splitting the team across floors.",
              },
              {
                icon: UtensilsCrossed,
                title: "Food for every plate",
                copy: "Kerala biryani and seafood for the spice lovers, veg starters and paneer curries for vegetarians, and Chinese noodles and fried rice for everyone else.",
              },
              {
                icon: Music,
                title: "A break from the office mood",
                copy: "Neon lights, 90s music and craft beer on tap turn a regular team meal into a team outing people talk about.",
              },
            ]}
          />
        </div>
      </Block>

      {/* CO-04 Team lunches */}
      <Block flush>
        <Split photo={photos.biryani}>
          <BlockHeading eyebrow="02 — Team Lunches">
            Team lunches in <em>Electronic City</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              Team lunches are one of the things we do most. We open at 12 PM every day, so a team can walk in, eat
              well and be back at their desks after lunch. Book ahead and your tables will be set and ready when you
              arrive.
            </p>
            <p>
              A good team lunch order: two or three starters for the table, a Kerala Style Chicken Biryani for every two
              people, and a Paneer Butter Masala with Jeera Rice for the vegetarians. Starters run ₹229 to ₹359 and{" "}
              <TextLink href="/kerala-food">Kerala mains</TextLink> ₹249 to ₹389.
            </p>
            <p>
              Need it fast? Tell us your time window when you book, and the kitchen will plan your order so the food
              comes out together.
            </p>
            <p>
              For corporate lunch restaurants in Electronic City, the small things matter: tables that are ready when
              you walk in, food that comes out on time, and a bill that is easy to split or pay in one go. Tell us how
              you want to pay when you book, and we&apos;ll keep it simple.
            </p>
          </Prose>
          <Actions>
            <PillLink href="#party-form" tone="gold">
              Book a team lunch
            </PillLink>
          </Actions>
        </Split>
      </Block>

      {/* CO-05 Set menus for office teams */}
      <Block flush>
        <div className="lux-card border border-line bg-white px-7 py-10 sm:px-12 sm:py-14">
          <BlockHeading eyebrow="03 — Set Menus">
            Set menus for <em>office teams</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              We offer set menus for office teams, so you know the cost per person before the day. Each set mixes veg
              and non-veg starters, a main, rice or noodles, and a drink. Tell us your headcount, budget and how many
              vegetarians, and we&apos;ll share the set menu on WhatsApp.
            </p>
          </Prose>
          <div className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-2">
            {/* [VERIFY Q4] Items and price per head go here once the client confirms. Until then: the handover fallback. */}
            <div>
              <h3 className="font-heading text-[1.5rem] leading-tight text-ink">Lunch set</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-ink-soft">Built around your budget</p>
            </div>
            <div>
              <h3 className="font-heading text-[1.5rem] leading-tight text-ink">Evening set with drinks</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-ink-soft">Built around your budget</p>
            </div>
          </div>
          {/* [VERIFY Q6] hidden: billing for company accounts (GST invoice, advance or deposit). */}
          <Actions>
            <PillLink href={groupWhatsApp} tone="gold" external>
              Ask for the set menu
            </PillLink>
          </Actions>
        </div>
      </Block>

      {/* CO-06 Office parties and evenings */}
      <Block flush>
        <div className="max-w-4xl">
          <BlockHeading eyebrow="04 — Office Parties">
            Office parties and <em>team dinners</em>
          </BlockHeading>
          <Prose className="mt-6">
            <p>
              Hitting a target, closing a release, welcoming new joiners or saying goodbye to a teammate: an office
              party should feel like a reward. At The 90s Club, your team gets reserved tables, platters for the table,
              Flying Fox craft beer on tap, cocktails and the music everyone grew up on.
            </p>
            <p>
              For pubs for corporate parties in Bangalore, the room matters. Ours is indoors on the top floor, fully
              air-conditioned, so the evening works in any season. We&apos;re open till 12 AM daily, and till 1 AM on
              event nights.
            </p>
            <p>
              The ₹999 Bucket Beer Combo gives you a beer bucket with one veg and one non-veg starter, a simple way to
              keep a big table going. Ask about BOGO drinks when you book.
            </p>
          </Prose>
          <Actions>
            <PillLink href="#party-form" tone="gold">
              Plan an office party
            </PillLink>
          </Actions>
        </div>
        <VenuePhoto photo={photos.neonBar} aspect="cinema" sizes="(min-width: 1440px) 1340px, 100vw" className="mt-12" />
      </Block>

      {/* CO-06b Lunch or evening */}
      <Block flush>
        <BlockHeading eyebrow="05 — Lunch or Evening">
          Team lunch or <em>evening party?</em>
        </BlockHeading>
        <InfoTable
          caption="Team lunch compared with an evening party"
          columns={["", "Team lunch", "Evening party"]}
          rows={[
            [
              "Best for",
              "Weekly team meets, new joiner welcomes, client lunches.",
              "Target wins, quarter-end, farewells, year-end parties.",
            ],
            ["Time", "From 12 PM, back at work by mid-afternoon.", "After work until 12 AM, or 1 AM on event nights."],
            [
              "Food",
              "Starters, biryani and curries, rice and noodles.",
              "Platters for the table, buckets, cocktails and Kerala mains.",
            ],
            ["Feel", "Calmer room, easy conversation.", "90s music, louder room, more of a celebration."],
            ["Book ahead", "A day or two for smaller teams.", "Earlier for Thursday to Saturday, the busy nights."],
          ]}
        />
        <Actions>
          <PillLink href="#party-form" tone="gold">
            Check a date
          </PillLink>
        </Actions>
      </Block>

      {/* CO-06c Why a retro pub works for teams */}
      <Block tone="dark">
        <Split photo={photos.boombox} tone="dark">
          <BlockHeading eyebrow="06 — The Theme" tone="dark">
            Why a 90s theme works <em>for team outings</em>
          </BlockHeading>
          <Prose tone="dark" className="mt-6">
            <p>
              Most office teams mix people in their twenties, thirties and forties. The 90s and early 2000s are the
              songs almost all of them know. That shared music breaks the ice faster than any team game.
            </p>
            <p>
              The room helps too: a boombox-print DJ booth, a disco-ball mural, neon lights and booth seating under
              hanging bulbs. It feels like a night out, not another meeting room, and it&apos;s still only a short trip
              from the office.
            </p>
          </Prose>
        </Split>
      </Block>

      {/* CO-07 Kinds of team events */}
      <Block>
        <BlockHeading eyebrow="07 — Team Events">
          Team events <em>we host</em>
        </BlockHeading>
        <Cards
          columns={3}
          className="mt-10"
          items={[
            {
              key: "outings",
              title: "Team outings",
              copy: "A change from the office canteen for the whole team, from lunch into the afternoon.",
            },
            {
              key: "get-togethers",
              title: "Office get-togethers",
              copy: "Monthly team meets, quarter-end evenings and festival get-togethers.",
            },
            {
              key: "joiners",
              title: "New joiner welcomes",
              copy: "A relaxed first meal so new people meet the team away from the desk.",
            },
            {
              key: "farewells",
              title: <TextLink href="/celebrations">Farewell lunches and dinners</TextLink>,
              copy: "Send a teammate off with a good meal and a few speeches.",
            },
            // [VERIFY Q8] hidden card: "Client lunches · A quieter table at lunchtime for a business meal with good Kerala food."
            {
              key: "group",
              title: "Group dining",
              copy: "Friends from work, alumni groups or a large family table. Groups of all sizes are welcome.",
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Not sure which kind of event you&apos;re planning? Send us the headcount and the reason for the get-together,
          and we&apos;ll suggest the right time, table plan and food for it.
        </p>
      </Block>

      {/* CO-08 How booking works */}
      <Block flush>
        <BlockHeading eyebrow="08 — Booking">
          How a team <em>booking works</em>
        </BlockHeading>
        <Steps
          className="mt-10"
          items={[
            {
              title: "1. Send the basics",
              copy: "Date, time, headcount and budget per head through the form or on WhatsApp.",
            },
            {
              title: "2. Get a plan",
              copy: "The team replies on WhatsApp with the table plan and a set menu or suggested order.",
            },
            {
              title: "3. Confirm",
              // [VERIFY Q4] "Jain" removed until the client confirms Jain options.
              copy: "Lock the date and headcount. Tell us about vegetarian guests and any food allergies early.",
            },
            {
              title: "4. Arrive and eat",
              copy: "Park at Millennium Plaza, take the lift to the top floor, and your tables are ready.",
            },
          ]}
        />
        <p className="prose-body mt-8 text-ink-soft">
          Book at least a few days ahead for groups over 20, and earlier for Friday nights and the end of the quarter.
        </p>
        <div id="party-form" className="mx-auto mt-12 max-w-2xl scroll-mt-28">
          <PartyEnquiryForm defaultOccasion="Team lunch" />
        </div>
      </Block>

      {/* CO-08b What to tell us */}
      <Block flush>
        <BlockHeading eyebrow="09 — Checklist">
          What to tell us <em>when you book</em>
        </BlockHeading>
        <Checklist
          items={[
            "Your company or team name, and one contact person with a phone number.",
            "The date, the start time, and how long you plan to stay.",
            "Headcount, and how many guests are vegetarian.",
            "Budget per head, with or without drinks.",
            "Any food allergies, so the kitchen can plan for them.",
            // [VERIFY Q8] "or a slide on the screen" removed until the client confirms a screen or mic.
            "Anything special: a cake for a farewell or a speech.",
          ]}
        />
        <Actions>
          <PillLink href={groupWhatsApp} tone="gold" external>
            WhatsApp these details
          </PillLink>
        </Actions>
      </Block>

      {/* CO-09 Getting your team here */}
      <Block flush>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <BlockHeading eyebrow="10 — Getting Here">
              Getting your <em>team here</em>
            </BlockHeading>
            <Prose className="mt-6">
              <p>
                The 90s Club is at Millennium Plaza, 396/48 Hosur Road, Veerasandra, Hebbagodi, Electronic City,
                Bengaluru 560100. It&apos;s on the top floor of the building.
              </p>
              <p>
                Teams come from offices in Electronic City Phase 1 and Phase 2, Hebbagodi, Bommasandra and Huskur Gate.
                Coming by metro? Biocon Hebbagodi on the Namma Metro Yellow Line is close by. Driving or booking cabs?
                Parking is on site, and you can share our Google Maps pin with the whole team.
              </p>
            </Prose>
            <Actions>
              <PillLink href={links.directions} tone="gold" external>
                Get directions
              </PillLink>
              <TextLink href="/visit" className="text-[0.95rem]">
                Directions, parking and hours
              </TextLink>
            </Actions>
          </div>
          <MapEmbed
            title="Map showing The 90s Club at Millennium Plaza on Hosur Road, Hebbagodi, near the Electronic City tech parks"
            className="min-h-[22rem] rounded-[var(--radius-photo)] lg:h-full"
          />
        </div>
      </Block>

      {/* CO-10 Menu picks for teams */}
      <Block flush>
        <BlockHeading eyebrow="11 — Menu Picks">
          What teams <em>order</em>
        </BlockHeading>
        <DishColumns
          columns={[
            {
              title: "Starters to share",
              dishes: ["Chicken 65", "Chilli Chicken", "Chilli Fish", "Dragon Paneer", "Crispy Corn", "Mushroom Pepper Dry"],
            },
            {
              title: "Mains",
              dishes: ["Kerala Style Chicken Biryani", "Butter Chicken", "Kadai Chicken", "Paneer Butter Masala", "Dal Tadka"],
            },
            {
              title: "Rice and noodles",
              dishes: [
                "Jeera Rice",
                "Veg Fried Rice Classic",
                "Chicken Fried Rice Classic",
                "Veg Noodles",
                "Schezwan Noodles Chicken",
              ],
            },
          ]}
        />
        <Actions>
          <PillLink href="/menu" tone="gold">
            See the full menu
          </PillLink>
        </Actions>
      </Block>

      {/* CO-11 FAQ */}
      <Block flush>
        <FaqList
          items={corporateFaqs}
          eyebrow="12 — FAQ"
          heading={
            <>
              Corporate booking <em>questions</em>
            </>
          }
        />
      </Block>

      {/* CO-12 Closing band */}
      <ClosingBand
        eyebrow="13 — Book a Table"
        title={
          <>
            Your next team meal, <em>sorted</em>
          </>
        }
        whatsappMessage={whatsappMessages.group}
      >
        <p>
          Send the date and headcount. We&apos;ll set the tables, plan the food and have it ready when your team walks
          in.
        </p>
      </ClosingBand>
    </>
  );
}

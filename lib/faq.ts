import { phone } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
};

/** Visible homepage FAQ. FAQPage JSON-LD must use these strings unchanged. */
export const homeFaqs: FaqItem[] = [
  {
    question: "What is the average cost for two at The 90s Club?",
    answer:
      "About ₹400 to ₹1,000 for two, depending on what you order. Starters run ₹229 to ₹359 and Kerala mains ₹249 to ₹389. The ₹999 Bucket Beer Combo adds a beer bucket with one veg and one non-veg starter.",
  },
  {
    question: "Do you serve Kerala food and seafood?",
    answer:
      "Yes. Kerala Style Chicken Biryani, Coconut Fish Curry, Naadan Chicken Curry, Chicken Stew, Prawns Ghee Roast, Prawns Pepper Fry and Chilli Fish are all on the card, alongside North Indian and Chinese plates.",
  },
  {
    question: "Is parking available?",
    answer: "Yes. Parking is available on site at Millennium Plaza.",
  },
  {
    question: "Is the seating indoors and air-conditioned?",
    answer:
      "Yes. It's an indoor room on the rooftop level of Millennium Plaza, fully AC, not open-air, with about 80 seats.",
  },
  {
    question: "How late are you open?",
    answer:
      "Open daily from 12 PM to 12 AM. On event nights, such as birthdays and special celebrations, the taproom stays open till 1 AM.",
  },
  {
    question: "Can I book a birthday party or team lunch?",
    answer: `Yes. Send your date, headcount and time through the enquiry form or WhatsApp ${phone.display}, and the team confirms on WhatsApp.`,
  },
  {
    question: "Which metro station is closest?",
    answer:
      "Biocon Hebbagodi on the Namma Metro Yellow Line is the nearest station. Millennium Plaza is on Hosur Road in Hebbagodi, a short auto ride away.",
  },
];

export const keralaFaqs: FaqItem[] = [
  {
    question: "Where can I get Kerala biryani and craft beer near Hebbagodi?",
    answer:
      "At The 90s Club, Millennium Plaza, Hosur Rd: Kerala biryani and Flying Fox craft beer under one roof.",
  },
  {
    question: "What Kerala dishes do you serve?",
    answer:
      "Kerala Style Chicken Biryani ₹349, Coconut Fish Curry ₹389, Naadan Chicken Curry ₹349, Chicken Stew ₹349, Prawns Ghee Roast ₹359, Prawns Pepper Fry ₹359.",
  },
  {
    question: "Is there seafood?",
    answer: "Yes: Coconut Fish Curry, Prawns Ghee Roast, Prawns Pepper Fry, Chilli Fish.",
  },
  {
    question: "Do you have veg options?",
    answer:
      "Yes: veg starters including Dragon Paneer and Gobi Manchurian, plus Paneer Butter Masala, Dal Tadka, and Kadai Paneer.",
  },
];

export const visitFaqs: FaqItem[] = [
  {
    question: "Where exactly is The 90s Club?",
    answer:
      "Millennium Plaza, 396/48 Hosur Rd, Dadi Reddy Layout, Veerasandra, Hebbagodi, Electronic City, Bengaluru 560100.",
  },
  {
    question: "What are the hours?",
    answer: "Open daily from 12 PM to 12 AM. Event nights run till 1 AM.",
  },
  {
    question: "Is there parking?",
    answer: "Yes, at Millennium Plaza.",
  },
  {
    question: "Who do I call?",
    answer: `${phone.display} for calls and WhatsApp, any time the taproom is open.`,
  },
];

/**
 * /celebrations FAQ (SEO handover CE-11). Hidden until the client answers:
 * - Q7 "Can we bring our own cake?"
 */
export const celebrationFaqs: FaqItem[] = [
  {
    question: "Can I book a birthday party at The 90s Club?",
    answer: `Yes. Send your date, headcount and time through the enquiry form or WhatsApp ${phone.display}, and the team confirms on WhatsApp.`,
  },
  {
    question: "How many people can you host?",
    answer: "About 80 seats in one room. The kitchen can feed a table of twenty without fuss.",
  },
  {
    question: "Is the venue indoors?",
    answer:
      "Yes. The 90s Club is on the top floor of Millennium Plaza, in a fully enclosed, air-conditioned room. It is not an open-air rooftop.",
  },
  {
    question: "How late can the party go?",
    answer: "We're open till 12 AM daily, and till 1 AM on event nights such as birthdays and special celebrations.",
  },
  {
    // Q3 fallback text. If the client confirms fixed packages, update this answer.
    question: "Do you have birthday packages?",
    answer: "We put together a group menu for your headcount and budget. Message us on WhatsApp to get one.",
  },
  {
    question: "Is there parking?",
    answer: "Yes. Parking is available on site at Millennium Plaza.",
  },
  {
    question: "Do you have vegetarian food for the party?",
    answer:
      "Yes. We serve veg starters like Dragon Paneer, Crispy Corn and Gobi Manchurian, plus Paneer Butter Masala, Dal Tadka and veg fried rice.",
  },
  {
    question: "Where is The 90s Club?",
    answer:
      "On the top floor of Millennium Plaza, 396/48 Hosur Road, Veerasandra, Hebbagodi, Electronic City, Bengaluru 560100. Biocon Hebbagodi metro is nearby.",
  },
];

/**
 * /corporate-team-dining FAQ (SEO handover CO-11). Hidden until the client answers:
 * - Q6 "Do you give a GST invoice?"
 */
export const corporateFaqs: FaqItem[] = [
  {
    question: "Can The 90s Club host a corporate party?",
    answer:
      "Yes. We host team lunches, office parties and team dinners for groups up to about 80 in one indoor, air-conditioned room.",
  },
  {
    question: "Do you have set menus for office teams?",
    answer: `Yes. Send your headcount and budget per head on WhatsApp ${phone.display}, and we'll share a set menu.`,
  },
  {
    question: "What time can we come for a team lunch?",
    answer: "From 12 PM, every day of the week.",
  },
  {
    question: "Is the venue indoors?",
    answer:
      "Yes. It's a fully enclosed, air-conditioned room on the top floor of Millennium Plaza. It is not an open-air rooftop.",
  },
  {
    question: "Is there parking for a team?",
    answer: "Yes. Parking is available on site at Millennium Plaza.",
  },
  {
    question: "How far is it from the Electronic City tech parks?",
    answer:
      "We're on Hosur Road in Hebbagodi, a short drive from Electronic City Phase 1 and Phase 2, with Biocon Hebbagodi metro nearby.",
  },
];

/**
 * /lunch-dinner FAQ (SEO handover LD-10). Hidden until the client answers:
 * - Q5 "Are children welcome?"
 */
export const lunchDinnerFaqs: FaqItem[] = [
  {
    question: "What time does The 90s Club open for lunch?",
    answer: "12 PM, every day of the week.",
  },
  {
    question: "How late is dinner served?",
    answer: "Until 12 AM every day, and till 1 AM on event nights.",
  },
  {
    question: "How much does lunch or dinner cost?",
    answer: "About ₹400 to ₹1,000 for two, depending on what you order.",
  },
  {
    question: "Do you serve vegetarian food?",
    answer:
      "Yes. Veg starters like Dragon Paneer and Crispy Corn, and mains like Paneer Butter Masala, Kadai Paneer and Dal Tadka.",
  },
  {
    question: "Do I need to book a table?",
    answer: `Not for most lunches. For dinner from Thursday to Saturday, and for groups, book on WhatsApp ${phone.display}.`,
  },
  {
    question: "Is the restaurant indoors?",
    answer: "Yes. It's a fully enclosed, air-conditioned room on the top floor of Millennium Plaza.",
  },
];

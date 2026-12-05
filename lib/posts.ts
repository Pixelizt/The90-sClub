import { photos, type Photo } from "@/lib/photos";

/** Blog covers use 16:9 crops in /photos/blog so homepage assets stay untouched. */
function blogCover<T extends { src: string; alt: string; position?: string }>(photo: T, alt: string): Omit<T, "position"> & { src: string; alt: string } {
  const file = photo.src.split("/").pop() as string;
  const { position: _ignored, ...rest } = photo;
  return { ...rest, src: `/photos/blog/${file}`, alt };
}


/**
 * Blog posts. Facts come only from the live site pages (/, /menu, /kerala-food, /visit).
 * Inline markup in text: **bold** and [label](/path). Internal links point only to live pages.
 */

export type PostBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  description: string;
  keyword: string;
  cover: Photo;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "what-to-order-with-biryani-in-electronic-city",
    title: "What to Order with Biryani in Electronic City: Curries, Starters and Seafood at The 90s Club",
    date: "2026-12-24",
    description: "Ordering biryani in Electronic City? Here is what to pair with the Kerala Style Chicken Biryani at The 90s Club, from Chicken Stew to ghee roasts and veg starters.",
    keyword: "biryani in electronic city",
    cover: blogCover(photos.chilliChicken, "Chilli Chicken with spring onion and sesame on a black plate, a starter to order with biryani in Electronic City at The 90s Club."),
    body: [
      {
        "type": "p",
        "text": "A great biryani is the star of the table, but it rarely arrives alone. The right curry, starter or side can turn a single plate into a full meal for the group. If you are ordering biryani in Electronic City at The 90s Club, this guide shows you what to pair with it."
      },
      {
        "type": "p",
        "text": "Everything here comes from the menu at The 90s Club, on the top floor of Millennium Plaza in Hebbagodi."
      },
      {
        "type": "h2",
        "text": "Start with the biryani itself"
      },
      {
        "type": "p",
        "text": "The Kerala Style Chicken Biryani is the bestseller at The 90s Club. It is made with short-grain rice and slow-cooked chicken, and it is served with curry and flatbread. That already makes it a complete plate, but there is plenty on the menu to build around it."
      },
      {
        "type": "h2",
        "text": "Curries to pair with biryani"
      },
      {
        "type": "p",
        "text": "A Kerala-style biryani works well with a curry that brings either richness or calm to the table. Here are the options from the Kerala signature plates:"
      },
      {
        "type": "p",
        "text": "**Chicken Stew** is the pairing the kitchen itself suggests. It is a mild, coconut-milk stew, and the menu suggests ordering it with the biryani."
      },
      {
        "type": "p",
        "text": "**Naadan Chicken Curry** is a home-style Kerala chicken curry with roasted spices. Choose it if your group likes deeper, spicier flavours."
      },
      {
        "type": "p",
        "text": "**Coconut Fish Curry** is fish simmered in a coconut gravy, the way it is done on the coast. It is a good choice for seafood lovers who want something gentle next to the biryani."
      },
      {
        "type": "p",
        "text": "You can read more about these plates on the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "Starters to order first"
      },
      {
        "type": "p",
        "text": "While you wait for the biryani, a few starters keep the table busy. The non-veg starters card has plenty to choose from."
      },
      {
        "type": "p",
        "text": "**Seafood and ghee roasts:** Prawns Ghee Roast, Prawns Pepper Fry, Chilli Fish and Chicken Ghee Roast. Chicken Ghee Roast is marked as the chef's pick."
      },
      {
        "type": "p",
        "text": "**Chicken starters:** Chilli Chicken, Dragon Chicken, Chicken 65, Chicken Kabab, Garlic Chicken, Lemon Chicken, Chicken Pepper Dry and Chicken Manchurian."
      },
      {
        "type": "h2",
        "text": "A pairing guide for your table"
      },
      {
        "type": "p",
        "text": "Here is a simple way to build your order around the biryani, depending on your group:"
      },
      {
        "type": "table",
        "head": [
          "Your group",
          "Starter",
          "Curry",
          "With the biryani"
        ],
        "rows": [
          [
            "Two people",
            "Chicken Ghee Roast",
            "Chicken Stew",
            "One Kerala Style Chicken Biryani to share"
          ],
          [
            "Seafood lovers",
            "Prawns Ghee Roast or Prawns Pepper Fry",
            "Coconut Fish Curry",
            "Biryani for the table"
          ],
          [
            "Spice fans",
            "Chilli Chicken or Chicken 65",
            "Naadan Chicken Curry",
            "Biryani for the table"
          ],
          [
            "Mixed veg and non-veg",
            "Dragon Paneer and Chilli Chicken",
            "Paneer Butter Masala and Chicken Stew",
            "Biryani plus Jeera Rice"
          ]
        ]
      },
      {
        "type": "p",
        "text": "These are suggestions, not fixed combos, so mix and match to suit your group."
      },
      {
        "type": "h2",
        "text": "Options for vegetarians at the table"
      },
      {
        "type": "p",
        "text": "If some of your group do not eat meat, they will not be left out. The veg starters include Dragon Paneer, Babycorn Chilli, Crispy Corn, Mushroom Pepper Dry, Mushroom Chilli, Chilli Paneer and Gobi Manchurian."
      },
      {
        "type": "p",
        "text": "For mains, Paneer Butter Masala, Dal Tadka and Kadai Paneer go well with Steamed Rice or Jeera Rice. The Chinese special section also has Veg Noodles and veg fried rice in classic and Schezwan styles."
      },
      {
        "type": "p",
        "text": "See all the options on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "Something to drink"
      },
      {
        "type": "p",
        "text": "The 90s Club is a taproom and a kitchen. Flying Fox craft beer is on tap, along with cocktails and beer buckets for the table. The seafood and ghee roasts are the plates that sell most with a beer bucket on a Friday night, so they are a natural match if you are having a drink. The full drinks list is shared on request."
      },
      {
        "type": "p",
        "text": "Please drink responsibly. Legal drinking age applies."
      },
      {
        "type": "h2",
        "text": "Plan your visit"
      },
      {
        "type": "p",
        "text": "The 90s Club is open daily from 12 PM to 12 AM, and till 1 AM on event nights. It is at Millennium Plaza, 396/48 Hosur Rd, Hebbagodi, Electronic City, next to the Biocon campus. The nearest metro station is Biocon Hebbagodi on the Namma Metro Yellow Line, and parking is available at the plaza."
      },
      {
        "type": "p",
        "text": "The room is fully enclosed and air-conditioned, with about 80 seats, so it suits both a quick lunch and a long dinner with friends. Directions are on the [visit page](/visit)."
      },
      {
        "type": "h2",
        "text": "Book your table"
      },
      {
        "type": "p",
        "text": "Send a WhatsApp message to +91 96321 41188 with your date, time and number of guests. The team will confirm on WhatsApp. If you are coming Thursday to Saturday, book early, as those are the busy nights."
      },
      {
        "type": "p",
        "text": "Ordering biryani in Electronic City is easy. Ordering the perfect spread around it takes a little planning. Start with a ghee roast, add the Chicken Stew, and let the Kerala Style Chicken Biryani do the rest. Find out more on the [home page](/)."
      }
    ],
  },
  {
    slug: "biryani-in-electronic-city-kerala-style-chicken-biryani",
    title: "Biryani in Electronic City: Kerala Style Chicken Biryani at The 90s Club",
    date: "2026-12-21",
    description: "Craving biryani in Electronic City? Meet the Kerala Style Chicken Biryani at The 90s Club, made with short-grain rice and slow-cooked chicken, served with curry and flatbread.",
    keyword: "biryani in electronic city",
    cover: blogCover(photos.biryani, "A bowl of Kerala-style biryani topped with spring onion, served with a curry and flatbread at The 90s Club in Electronic City."),
    body: [
      {
        "type": "p",
        "text": "Biryani means different things to different people. Some grew up on one regional style, some on another, and most have strong opinions about which is right. If you are looking for biryani in Electronic City with a Kerala touch, the Kerala Style Chicken Biryani at The 90s Club is the dish to try."
      },
      {
        "type": "p",
        "text": "It is the bestseller on the menu, and it is the plate that best explains what this kitchen is about."
      },
      {
        "type": "h2",
        "text": "Why a Kerala biryani"
      },
      {
        "type": "p",
        "text": "When Akhil Kumar and Sathish opened The 90s Club in February 2026, they set one rule for the kitchen: cook the food they grew up on. In their view, Electronic City had plenty of places for a pint but very few for a proper Kerala chicken biryani."
      },
      {
        "type": "p",
        "text": "So the biryani became a centrepiece. The kitchen leads with Kerala plates, and this one sits at the top as the bestseller."
      },
      {
        "type": "h2",
        "text": "What goes into the Kerala Style Chicken Biryani"
      },
      {
        "type": "p",
        "text": "According to the kitchen, the Kerala Style Chicken Biryani is made with short-grain rice and slow-cooked chicken. It is served with curry and flatbread on the side."
      },
      {
        "type": "p",
        "text": "Here is how it compares with other Kerala plates on the menu:"
      },
      {
        "type": "table",
        "head": [
          "Dish",
          "How the kitchen describes it"
        ],
        "rows": [
          [
            "Kerala Style Chicken Biryani",
            "The bestseller. Short-grain rice, slow-cooked chicken, served with curry and flatbread"
          ],
          [
            "Chicken Stew",
            "Mild, coconut-milk stew. Order it with the biryani for the table"
          ],
          [
            "Naadan Chicken Curry",
            "Home-style Kerala chicken curry with roasted spices"
          ],
          [
            "Coconut Fish Curry",
            "Fish simmered in a coconut gravy, the way it is done on the coast"
          ]
        ]
      },
      {
        "type": "p",
        "text": "With the curry and flatbread on the side, it is a complete meal on one plate, and it pairs naturally with the other Kerala dishes on the card."
      },
      {
        "type": "h2",
        "text": "How to order it"
      },
      {
        "type": "p",
        "text": "The biryani works well on its own, but it is even better shared. The kitchen recommends ordering the Chicken Stew with the biryani for the table. The mild coconut-milk stew balances the spices and turns a single plate into a proper spread."
      },
      {
        "type": "p",
        "text": "If you are in a group, add a seafood or ghee roast starter. Prawns Ghee Roast, Prawns Pepper Fry and Chicken Ghee Roast are all on the menu, and they make a good opening before the biryani arrives."
      },
      {
        "type": "p",
        "text": "You can see the full list of dishes on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "Biryani in Electronic City, with a retro twist"
      },
      {
        "type": "p",
        "text": "The 90s Club is not a typical biryani spot. It is a retro taproom and kitchen, so your biryani comes with the music you grew up on and a room full of 90s details, from the boombox booth to the cassette-wall art."
      },
      {
        "type": "p",
        "text": "That makes it a good choice when you want more than a quick meal. Come for the biryani, and stay for the room."
      },
      {
        "type": "h2",
        "text": "Lunch or dinner"
      },
      {
        "type": "p",
        "text": "The 90s Club is open daily from 12 PM to 12 AM, so you can drop in for biryani at lunch or come later for dinner. On event nights, the taproom stays open till 1 AM."
      },
      {
        "type": "p",
        "text": "The room is on the top floor of Millennium Plaza, fully enclosed and air-conditioned, with about 80 seats. That keeps lunch comfortable on a hot day, and dinner relaxed on a rainy evening."
      },
      {
        "type": "h2",
        "text": "What else is on the Kerala menu"
      },
      {
        "type": "p",
        "text": "If the biryani wins you over, the rest of the Kerala menu is worth exploring on your next visit. Coconut Fish Curry and Naadan Chicken Curry are both signature plates, and the seafood section includes Prawns Ghee Roast, Prawns Pepper Fry and Chilli Fish."
      },
      {
        "type": "p",
        "text": "For more about these dishes and the story behind the kitchen, visit the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "Where to find it"
      },
      {
        "type": "p",
        "text": "The 90s Club is at Millennium Plaza, 396/48 Hosur Rd, Hebbagodi, Electronic City, Bengaluru 560100, next to the Biocon campus. The nearest metro station is Biocon Hebbagodi on the Namma Metro Yellow Line, a short auto ride away. Parking is available at the plaza."
      },
      {
        "type": "p",
        "text": "Full directions and a map are on the [visit page](/visit)."
      },
      {
        "type": "h2",
        "text": "Booking a table"
      },
      {
        "type": "p",
        "text": "Walk-ins are welcome, but if you are coming with a group, it helps to book. Send a WhatsApp message to +91 96321 41188 with your date, time and number of guests, and the team will confirm on WhatsApp. Thursday to Saturday are the busy nights."
      },
      {
        "type": "h2",
        "text": "The verdict"
      },
      {
        "type": "p",
        "text": "If you are searching for biryani in Electronic City and want something a little different, the Kerala Style Chicken Biryani at The 90s Club deserves a place on your list. Order it with the Chicken Stew, add a ghee roast, and you will understand why it is the bestseller."
      },
      {
        "type": "p",
        "text": "See more of the club on the [home page](/)."
      }
    ],
  },
  {
    slug: "restobar-in-electronic-city-team-lunches",
    title: "Team Lunches at a Restobar in Electronic City: Booking a Table at The 90s Club",
    date: "2026-12-17",
    description: "Planning a team lunch at a restobar in Electronic City? Here is how The 90s Club handles office groups, set menus, seating, parking and WhatsApp booking.",
    keyword: "restobar in electronic city",
    cover: blogCover(photos.booth, "Booth seating with orange tables under hanging bulbs at The 90s Club, a restobar in Electronic City, ready for a team lunch."),
    body: [
      {
        "type": "p",
        "text": "Planning a team lunch sounds simple until you try to find a place that suits everyone. Some colleagues want a proper meal, some want a drink, and some want somewhere comfortable to talk. A restobar in Electronic City can do all three, and The 90s Club on Hosur Road in Hebbagodi lists team lunches as one of the things it does most."
      },
      {
        "type": "p",
        "text": "This guide covers what to expect and how to book for your office group."
      },
      {
        "type": "h2",
        "text": "Why a restobar works for team lunches"
      },
      {
        "type": "p",
        "text": "A restobar combines a restaurant kitchen with a bar. For a team outing, that means one booking covers food for everyone and drinks for those who want them. Nobody has to compromise, and the group stays together in one place."
      },
      {
        "type": "p",
        "text": "At The 90s Club, the kitchen leads with Kerala plates, with North Indian and Chinese dishes on the same card. The bar pours Flying Fox craft beer and cocktails. The full menu is veg and non-veg, so mixed groups are easy to feed."
      },
      {
        "type": "h2",
        "text": "Team lunches are a regular here"
      },
      {
        "type": "p",
        "text": "The parties and events section of the website lists team lunches and corporate groups as a core offering, with set menus for office teams. It also says the kitchen can feed a table of twenty without fuss, and that team lunches are among the bookings it handles most."
      },
      {
        "type": "p",
        "text": "That experience matters when you are organising for a group. Food arriving together, enough seating, and a team used to large tables all make the afternoon easier."
      },
      {
        "type": "h2",
        "text": "Convenient for the E-City office crowd"
      },
      {
        "type": "p",
        "text": "The 90s Club is at Millennium Plaza on Hosur Road, next to the Biocon campus. According to the venue, its guests include the office crowd from E-City Phase 1 and Phase 2, about two kilometres up Hosur Road."
      },
      {
        "type": "p",
        "text": "For teams travelling by metro, the nearest station is Biocon Hebbagodi on the Namma Metro Yellow Line, a short auto ride from the plaza. Parking is available at Millennium Plaza for anyone driving."
      },
      {
        "type": "h2",
        "text": "The room and seating"
      },
      {
        "type": "p",
        "text": "The 90s Club is on the top floor of Millennium Plaza. The room is fully enclosed and air-conditioned, so a midday lunch stays comfortable whatever the weather. There are about 80 seats, including booth seating with orange tables under hanging bulbs and high tables near the lit logo bar."
      },
      {
        "type": "p",
        "text": "The retro decor gives the team something to talk about too, from the boombox booth to the cassette-wall art."
      },
      {
        "type": "h2",
        "text": "What to order for a group"
      },
      {
        "type": "p",
        "text": "Ordering for a team is easier when you mix a few shared starters with filling mains. Here is a simple way to plan it using dishes from the menu:"
      },
      {
        "type": "table",
        "head": [
          "Course",
          "Veg picks",
          "Non-veg picks"
        ],
        "rows": [
          [
            "Starters",
            "Dragon Paneer, Crispy Corn, Gobi Manchurian",
            "Chilli Chicken, Chicken 65, Prawns Ghee Roast"
          ],
          [
            "Mains",
            "Paneer Butter Masala, Dal Tadka, Kadai Paneer",
            "Kerala Style Chicken Biryani, Naadan Chicken Curry, Butter Chicken"
          ],
          [
            "Seafood",
            "Not applicable",
            "Coconut Fish Curry, Prawns Pepper Fry, Chilli Fish"
          ],
          [
            "Rice and noodles",
            "Jeera Rice, Veg Fried Rice, Veg Noodles",
            "Chicken Fried Rice, Chicken Noodles"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The Kerala Style Chicken Biryani is the bestseller and a safe choice for a group. Chicken Stew, a mild coconut-milk stew, goes well alongside it. You can browse every section on the [menu page](/menu) and read about the signature plates on the [Kerala food page](/kerala-food)."
      },
      {
        "type": "p",
        "text": "Since set menus for office teams are offered, it is worth asking about one when you enquire."
      },
      {
        "type": "h2",
        "text": "Hours that suit lunch"
      },
      {
        "type": "p",
        "text": "The 90s Club opens at 12 PM every day and stays open until 12 AM, so lunch bookings fit easily into the working day. If your team lunch turns into an evening, event nights run till 1 AM."
      },
      {
        "type": "h2",
        "text": "How to book a team lunch"
      },
      {
        "type": "p",
        "text": "Booking is done on WhatsApp, and it only takes a minute. You have two easy options:"
      },
      {
        "type": "ol",
        "items": [
          "Use the party enquiry form on the [home page](/). Fill in your name, phone number, date, number of guests and choose \"Team lunch\" as the occasion. The form sends your plan to the team on WhatsApp.",
          "Send a message directly to +91 96321 41188 with your date, headcount and time."
        ]
      },
      {
        "type": "p",
        "text": "Either way, the team confirms on WhatsApp. The same number takes calls whenever the taproom is open."
      },
      {
        "type": "h2",
        "text": "Getting the food out on time"
      },
      {
        "type": "p",
        "text": "If your team has a fixed window, say so when you book. The [corporate team dining page](/corporate-team-dining) explains that the kitchen will plan your order so the food comes out together, and that tables can be set and ready when you arrive. A simple group order is two or three starters for the table, a Kerala Style Chicken Biryani for every two people, and Paneer Butter Masala with Jeera Rice for vegetarians. Tell the team how you want to pay, whether split or as one bill, so settling up is quick."
      },
      {
        "type": "h2",
        "text": "A short checklist for organisers"
      },
      {
        "type": "ul",
        "items": [
          "Confirm your headcount before you enquire",
          "Share the date and arrival time on WhatsApp",
          "Ask about set menus for office teams",
          "Check who is driving and who will take the metro",
          "Note any vegetarian guests so the order is balanced"
        ]
      },
      {
        "type": "h2",
        "text": "Plan your next team outing"
      },
      {
        "type": "p",
        "text": "A restobar in Electronic City that handles office groups regularly takes a lot of stress out of planning. With a Kerala kitchen, a Flying Fox taproom, an air-conditioned room and parking at the plaza, The 90s Club is set up for team lunches. Full directions are on the [visit page](/visit)."
      },
      {
        "type": "p",
        "text": "Please drink responsibly. Legal drinking age applies."
      }
    ],
  },
  {
    slug: "restobar-in-electronic-city-kerala-kitchen-taproom",
    title: "Restobar in Electronic City: A Kerala Kitchen and Taproom Under One Roof at The 90s Club",
    date: "2026-12-14",
    description: "The 90s Club is a restobar in Electronic City that pairs Kerala plates with Flying Fox craft beer, 90s music and a retro room at Millennium Plaza, Hebbagodi.",
    keyword: "restobar in electronic city",
    cover: blogCover(photos.neonBeer, "A neon sign of two clinking beer bottles on a stone wall framed in purple light at The 90s Club, a restobar in Electronic City."),
    body: [
      {
        "type": "p",
        "text": "A good restobar does two jobs well. It serves food you would happily eat at a restaurant, and it pours drinks you would happily order at a bar. If you are looking for a restobar in Electronic City that does both, The 90s Club, on the top floor of Millennium Plaza in Hebbagodi, is built around that balance."
      },
      {
        "type": "p",
        "text": "Here is what sets it apart and how to plan a visit."
      },
      {
        "type": "h2",
        "text": "What is The 90s Club?"
      },
      {
        "type": "p",
        "text": "The 90s Club, also known as The 90s Club Taproom and Kitchen, opened in February 2026. Two friends, Akhil Kumar and Sathish, started it because they wanted three things in one place: the music they grew up on, the Kerala food they missed in Electronic City, and a taproom where a Thursday night can run late."
      },
      {
        "type": "p",
        "text": "The result is a retro taproom with a Kerala kitchen. Part restaurant, part bar, and fully committed to the 90s."
      },
      {
        "type": "h2",
        "text": "The restaurant side: a Kerala kitchen"
      },
      {
        "type": "p",
        "text": "Many places in the area focus on drinks first and food second. At The 90s Club, the kitchen has a clear identity. It leads with Kerala plates and backs them with North Indian curries and Chinese favourites."
      },
      {
        "type": "p",
        "text": "The signature dishes are:"
      },
      {
        "type": "ul",
        "items": [
          "Kerala Style Chicken Biryani, the bestseller",
          "Coconut Fish Curry",
          "Naadan Chicken Curry",
          "Chicken Stew"
        ]
      },
      {
        "type": "p",
        "text": "On the seafood side, Prawns Ghee Roast, Prawns Pepper Fry and Chilli Fish stand out, along with the Chicken Ghee Roast. You can learn more about the kitchen on the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "The bar side: Flying Fox craft beer"
      },
      {
        "type": "p",
        "text": "The bar pours Flying Fox craft beer on tap, along with cocktails and beer buckets for the table. Bucket offers and BOGO deals on selected drinks are part of the taproom too. The drinks list is shared on request, so ask the team what is pouring."
      },
      {
        "type": "p",
        "text": "Because the kitchen sits right next to the taps, food and drinks arrive together. That is what makes a restobar feel relaxed rather than rushed."
      },
      {
        "type": "h2",
        "text": "Restobar at a glance"
      },
      {
        "type": "p",
        "text": "Here is a quick summary of what you can expect:"
      },
      {
        "type": "table",
        "head": [
          "Feature",
          "At The 90s Club"
        ],
        "rows": [
          [
            "Food",
            "Kerala plates, North Indian and Chinese"
          ],
          [
            "Drinks",
            "Flying Fox craft beer, cocktails, beer buckets"
          ],
          [
            "Menu",
            "Veg and non-veg"
          ],
          [
            "Music",
            "The music you grew up on, all night"
          ],
          [
            "Seating",
            "About 80 seats, fully enclosed and air-conditioned"
          ],
          [
            "Hours",
            "12 PM to 12 AM daily, till 1 AM on event nights"
          ],
          [
            "Parking",
            "At Millennium Plaza"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "The retro room"
      },
      {
        "type": "p",
        "text": "A restobar in Electronic City needs a room people want to stay in, and The 90s Club leans fully into its theme. Everything in the room, from the boombox booth to the cassette-wall art, nods to the 90s."
      },
      {
        "type": "p",
        "text": "You will see a neon sign of clinking beer bottles on a stone wall, blue neon lines on the ceiling, and a backlit logo on a green wall. Booth seating with orange tables sits under hanging bulbs, while high tables with stools line up near the lit logo bar. The music corner has a boombox-print DJ booth and a disco-ball mural."
      },
      {
        "type": "h2",
        "text": "Event nights"
      },
      {
        "type": "p",
        "text": "On event nights, the music runs till 1 AM. The 90s Club announces its event nights and new plates from the kitchen on Instagram at @the90sclubretropub. Following the page is the easiest way to know what is coming up."
      },
      {
        "type": "h2",
        "text": "Vegetarian-friendly too"
      },
      {
        "type": "p",
        "text": "A restobar should work for the whole table. Vegetarian guests can choose from Dragon Paneer, Babycorn Chilli, Crispy Corn, Mushroom Pepper Dry, Mushroom Chilli, Chilli Paneer and Gobi Manchurian as starters. For mains, Paneer Butter Masala, Dal Tadka and Kadai Paneer are on the card. The Chinese special section also has veg noodles and fried rice."
      },
      {
        "type": "p",
        "text": "See every section on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "Getting there"
      },
      {
        "type": "p",
        "text": "The 90s Club is at Millennium Plaza, 396/48 Hosur Rd, Dadi Reddy Layout, Veerasandra, Hebbagodi, Electronic City, Bengaluru 560100. Millennium Plaza is next to the Biocon campus, and the nearest metro station is Biocon Hebbagodi on the Namma Metro Yellow Line."
      },
      {
        "type": "p",
        "text": "Guests come from Electronic City, Hebbagodi and Anantha Nagar, as well as the office crowd from E-City Phase 1 and Phase 2, about two kilometres up Hosur Road. Directions and a map are on the [visit page](/visit)."
      },
      {
        "type": "h2",
        "text": "Booking a table"
      },
      {
        "type": "p",
        "text": "Send a WhatsApp message to +91 96321 41188 with your date, time and number of guests, and the team will confirm on WhatsApp. Thursday to Saturday are the busy nights, so book early if you plan to visit then."
      },
      {
        "type": "p",
        "text": "If you want a restobar in Electronic City where the food is as much of a draw as the beer, The 90s Club is a good place to start. Explore more on the [home page](/)."
      },
      {
        "type": "p",
        "text": "Please drink responsibly. Legal drinking age applies."
      }
    ],
  },
  {
    slug: "restaurant-in-electronic-city-with-bar",
    title: "A Restaurant in Electronic City That Also Has a Bar: Food and Flying Fox at The 90s Club",
    date: "2026-12-10",
    description: "Want dinner and drinks in one place? The 90s Club is a restaurant in Electronic City with a Kerala kitchen and a Flying Fox taproom under one roof.",
    keyword: "restaurant in electronic city",
    cover: blogCover(photos.neonBar, "The bar counter at The 90s Club, a restaurant in Electronic City, with the arched 90s Club logo lit on a blue LED bar front and bar stools in front."),
    body: [
      {
        "type": "p",
        "text": "Sometimes you want a proper meal. Sometimes you want a cold pint. Most of the time, you want both without moving between two places. If you are looking for a restaurant in Electronic City that also has a bar, The 90s Club brings a Kerala kitchen and a Flying Fox taproom together under one roof."
      },
      {
        "type": "p",
        "text": "Here is how the food and the bar work together, and how to make the most of a visit."
      },
      {
        "type": "h2",
        "text": "One roof, two halves"
      },
      {
        "type": "p",
        "text": "The 90s Club calls itself a taproom and kitchen, and that describes it well. On one side, a kitchen leads with Kerala plates. On the other, a bar pours Flying Fox craft beer and mixes cocktails."
      },
      {
        "type": "p",
        "text": "The two are close together by design. The kitchen sits next to the taps, so starters keep coming to the table while the beer is poured. It is a simple setup that makes long dinners feel easy."
      },
      {
        "type": "h2",
        "text": "The kitchen: Kerala first"
      },
      {
        "type": "p",
        "text": "Akhil Kumar and Sathish opened The 90s Club in February 2026 to cook the food they grew up on. The menu reflects that, with Kerala dishes at the front and North Indian and Chinese plates for the rest of the table."
      },
      {
        "type": "p",
        "text": "The signature plates include:"
      },
      {
        "type": "ul",
        "items": [
          "**Kerala Style Chicken Biryani**, the bestseller, with short-grain rice and slow-cooked chicken, served with curry and flatbread",
          "**Coconut Fish Curry**, fish simmered in a coconut gravy, the way it is done on the coast",
          "**Naadan Chicken Curry**, a home-style Kerala chicken curry with roasted spices",
          "**Chicken Stew**, a mild, coconut-milk stew that goes well with the biryani"
        ]
      },
      {
        "type": "p",
        "text": "Read more about these plates on the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "The bar: Flying Fox and cocktails"
      },
      {
        "type": "p",
        "text": "The bar pours Flying Fox craft beer on tap. They also have cocktails, and beer buckets built for a table of friends. The taproom also runs bucket offers and BOGO deals on selected drinks."
      },
      {
        "type": "p",
        "text": "The drinks list is shared on request, so the easiest approach is to ask the team what is pouring when you sit down."
      },
      {
        "type": "h2",
        "text": "Food and drink pairings to try"
      },
      {
        "type": "p",
        "text": "Because the food and bar sit side by side, it is worth thinking about what to order together. Here are a few pairings based on the menu:"
      },
      {
        "type": "table",
        "head": [
          "If you are drinking",
          "Try this from the kitchen"
        ],
        "rows": [
          [
            "Flying Fox craft beer",
            "Prawns Ghee Roast or Chilli Fish"
          ],
          [
            "A beer bucket with friends",
            "Prawns Pepper Fry, Chicken Ghee Roast and Chilli Chicken"
          ],
          [
            "A cocktail",
            "Dragon Paneer or Crispy Corn"
          ],
          [
            "Something light",
            "Chicken Stew with the biryani"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The seafood and ghee roasts are the plates that sell most with a beer bucket on a Friday night, so they are a reliable place to start."
      },
      {
        "type": "h2",
        "text": "Options for every kind of eater"
      },
      {
        "type": "p",
        "text": "A restaurant in Electronic City with a bar needs to work for the whole group, not just the beer drinkers. The 90s Club has a full veg and non-veg menu."
      },
      {
        "type": "p",
        "text": "Vegetarian guests can choose from starters like Dragon Paneer, Babycorn Chilli, Mushroom Pepper Dry and Gobi Manchurian, and mains such as Paneer Butter Masala, Dal Tadka and Kadai Paneer. Non-vegetarians have chicken starters, Kerala seafood, Butter Chicken and Kadai Chicken. The Chinese special section adds noodles and fried rice."
      },
      {
        "type": "p",
        "text": "You can see the full card on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "The room"
      },
      {
        "type": "p",
        "text": "The 90s Club is a retro taproom. The decor is a nod to the 90s, from the boombox booth to the cassette-wall art, and the music you grew up on plays all night. There is booth seating with orange tables under hanging bulbs, plus high tables near the lit logo bar."
      },
      {
        "type": "p",
        "text": "The room is on the top floor of Millennium Plaza, fully enclosed and air-conditioned, with about 80 seats."
      },
      {
        "type": "h2",
        "text": "Who it suits"
      },
      {
        "type": "p",
        "text": "The format works for many kinds of evenings. The parties and events section of the site lists team lunches and corporate groups, date nights and student hangouts. The kitchen can feed a table of twenty without fuss, so group dinners are easy to plan."
      },
      {
        "type": "h2",
        "text": "Hours, location and booking"
      },
      {
        "type": "p",
        "text": "The 90s Club is open daily from 12 PM to 12 AM, and till 1 AM on event nights. It is at Millennium Plaza, 396/48 Hosur Rd, Hebbagodi, Electronic City, next to the Biocon campus. The nearest metro is Biocon Hebbagodi on the Namma Metro Yellow Line, and parking is available at the plaza."
      },
      {
        "type": "p",
        "text": "To book, send a WhatsApp message to +91 96321 41188 with your date, time and number of guests. The [visit page](/visit) has the map and directions."
      },
      {
        "type": "p",
        "text": "If you want a restaurant in Electronic City where dinner and drinks happen at the same table, The 90s Club is built for exactly that. See more on the [home page](/)."
      },
      {
        "type": "p",
        "text": "Please drink responsibly. Legal drinking age applies."
      }
    ],
  },
  {
    slug: "restaurants-in-electronic-city-kerala-kitchen",
    title: "Restaurants in Electronic City with a Kerala Kitchen: The Menu at The 90s Club",
    date: "2026-12-07",
    description: "A guide to the menu at The 90s Club, one of the restaurants in Electronic City with a Kerala kitchen, from biryani and seafood to veg, North Indian and Chinese plates.",
    keyword: "restaurant in electronic city",
    cover: blogCover(photos.foodSpread, "Chilli chicken, biryani, a curry, flatbread and two cocktails on a table at The 90s Club, a restaurant in Electronic City, with the lit bar logo behind."),
    body: [
      {
        "type": "p",
        "text": "There is no shortage of restaurants in Electronic City, but finding one with a genuine Kerala kitchen takes a little more searching. The 90s Club, on the top floor of Millennium Plaza in Hebbagodi, puts Kerala food at the front of its menu and builds the rest of the card around it."
      },
      {
        "type": "p",
        "text": "This guide takes you through the menu section by section, so you know what to order before you arrive."
      },
      {
        "type": "h2",
        "text": "Why a Kerala kitchen in Electronic City"
      },
      {
        "type": "p",
        "text": "Akhil Kumar and Sathish opened The 90s Club in February 2026 with one rule for the kitchen: cook the food they grew up on. As they saw it, Electronic City had plenty of places for a pint, but very few for a proper Kerala chicken biryani, a coconut fish curry or a prawn ghee roast done right."
      },
      {
        "type": "p",
        "text": "So the kitchen leads with those plates. North Indian curries and Chinese favourites sit alongside them for the rest of the table, which makes it easy to bring a group with different tastes."
      },
      {
        "type": "h2",
        "text": "How the menu is organised"
      },
      {
        "type": "p",
        "text": "The food card is split into four clear sections. Here is a quick overview:"
      },
      {
        "type": "table",
        "head": [
          "Section",
          "What you will find"
        ],
        "rows": [
          [
            "Veg starters",
            "Paneer, mushroom, babycorn, corn and gobi plates"
          ],
          [
            "Non-veg starters",
            "Chicken, fish and prawn starters, including Kerala seafood"
          ],
          [
            "Indian main course",
            "Kerala signatures, North Indian curries and rice"
          ],
          [
            "Chinese special",
            "Noodles and fried rice"
          ]
        ]
      },
      {
        "type": "p",
        "text": "You can see the complete list on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "The Kerala signature plates"
      },
      {
        "type": "p",
        "text": "These are the dishes the kitchen is proudest of, and the ones most guests come for."
      },
      {
        "type": "p",
        "text": "**Kerala Style Chicken Biryani** is the bestseller. It is made with short-grain rice and slow-cooked chicken and served with curry and flatbread."
      },
      {
        "type": "p",
        "text": "**Coconut Fish Curry** is fish simmered in a coconut gravy, the way it is done on the coast."
      },
      {
        "type": "p",
        "text": "**Naadan Chicken Curry** is a home-style Kerala chicken curry with roasted spices."
      },
      {
        "type": "p",
        "text": "**Chicken Stew** is a mild, coconut-milk stew. The kitchen suggests ordering it with the biryani for the table."
      },
      {
        "type": "p",
        "text": "For more on these dishes, visit the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "Seafood and ghee roasts"
      },
      {
        "type": "p",
        "text": "If you enjoy seafood, this part of the menu is worth exploring. Prawns Ghee Roast and Prawns Pepper Fry are both marked as Kerala plates, and Chilli Fish is on the starters card too. Chicken Ghee Roast is the chef's pick."
      },
      {
        "type": "p",
        "text": "These are the plates that sell most with a beer bucket on a Friday night, so they work well as sharing dishes at the start of a meal."
      },
      {
        "type": "h2",
        "text": "Non-veg starters for the table"
      },
      {
        "type": "p",
        "text": "Beyond the seafood, the non-veg starters cover a wide range of chicken dishes. You will find Chilli Chicken, Dragon Chicken, Chicken 65, Chicken Kabab, Garlic Chicken, Lemon Chicken, Chicken Pepper Dry and Chicken Manchurian. These are easy to share and pair well with drinks from the bar."
      },
      {
        "type": "h2",
        "text": "Vegetarian options"
      },
      {
        "type": "p",
        "text": "Vegetarian guests have plenty to choose from. The veg starters include Dragon Paneer, Babycorn Chilli, Crispy Corn, Mushroom Pepper Dry, Mushroom Chilli, Chilli Paneer and Gobi Manchurian."
      },
      {
        "type": "p",
        "text": "For mains, Paneer Butter Masala, Dal Tadka and Kadai Paneer are on the Indian main course card, with Steamed Rice and Jeera Rice on the side."
      },
      {
        "type": "h2",
        "text": "North Indian and Chinese favourites"
      },
      {
        "type": "p",
        "text": "Not everyone at the table will want Kerala food, and that is fine. Butter Chicken and Kadai Chicken are on the Indian main course card."
      },
      {
        "type": "p",
        "text": "The Chinese special section includes Veg Noodles, Chicken Noodles, Egg Noodles, and Schezwan Noodles in veg and chicken versions. There is also fried rice in classic and Schezwan styles, with veg, egg and chicken options."
      },
      {
        "type": "h2",
        "text": "What to drink with your meal"
      },
      {
        "type": "p",
        "text": "The 90s Club is a restaurant and a taproom, so the bar is part of the experience. Flying Fox craft beer is on tap, alongside cocktails and beer buckets for the table. The full drinks list is shared on request. Please drink responsibly. Legal drinking age applies."
      },
      {
        "type": "h2",
        "text": "Planning your visit"
      },
      {
        "type": "p",
        "text": "The 90s Club is at Millennium Plaza, 396/48 Hosur Rd, Hebbagodi, Electronic City. It is open daily from 12 PM to 12 AM, and till 1 AM on event nights. The room is fully enclosed and air-conditioned, with about 80 seats, and parking is available at the plaza."
      },
      {
        "type": "p",
        "text": "To book a table, send a WhatsApp message to +91 96321 41188 with your date, time and number of guests. You will find directions and a map on the [visit page](/visit)."
      },
      {
        "type": "p",
        "text": "Among the restaurants in Electronic City, few put Kerala food first the way The 90s Club does. Start with the biryani, add a seafood starter, and let the rest of the table pick from the wider menu. Explore more on the [home page](/)."
      }
    ],
  },
  {
    slug: "pub-in-electronic-city-late-evenings",
    title: "Late Evenings at a Pub in Electronic City: Hours, Indoor Seating and How to Book at The 90s Club",
    date: "2026-12-03",
    description: "Planning a late evening at a pub in Electronic City? Here are The 90s Club's hours, event nights, indoor AC seating, parking and how to book on WhatsApp.",
    keyword: "pub in electronic city",
    cover: blogCover(photos.boombox, "The music corner at The 90s Club, a pub in Electronic City, with a boombox-print DJ booth, a disco-ball mural and a purple neon wall."),
    body: [
      {
        "type": "p",
        "text": "Some evenings need a little more time. Maybe work ran late, maybe friends are in town, or maybe it is simply Thursday. If you are looking for a pub in Electronic City where the night does not have to end early, The 90s Club was built with that in mind."
      },
      {
        "type": "p",
        "text": "When Akhil Kumar and Sathish opened The 90s Club in February 2026, part of the plan was a taproom where a Thursday night can run late. Here is everything you need to know to plan a late evening there."
      },
      {
        "type": "h2",
        "text": "Opening hours at a glance"
      },
      {
        "type": "p",
        "text": "The 90s Club is open every day of the week, from noon to midnight. On event nights, the taproom stays open an hour longer."
      },
      {
        "type": "table",
        "head": [
          "Day",
          "Hours"
        ],
        "rows": [
          [
            "Monday to Sunday",
            "12 PM to 12 AM"
          ],
          [
            "Event nights",
            "Till 1 AM"
          ],
          [
            "Busy nights",
            "Thursday to Saturday"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Because Thursday to Saturday are the busy nights, booking ahead is a good idea if you are coming later in the week or with a larger group."
      },
      {
        "type": "h2",
        "text": "What event nights look like"
      },
      {
        "type": "p",
        "text": "Event nights are when the music runs till 1 AM. The 90s Club shares its event nights and new plates from the kitchen on Instagram at @the90sclubretropub. If you want to time your visit around one, that page is the place to check before you head out."
      },
      {
        "type": "p",
        "text": "Even on a regular night, the music you grew up on plays all night. The music corner, with its boombox-print DJ booth, disco-ball mural and purple neon wall, sets the tone for the whole room."
      },
      {
        "type": "h2",
        "text": "Indoor, air-conditioned seating"
      },
      {
        "type": "p",
        "text": "The 90s Club is on the top floor of Millennium Plaza, but the room is fully enclosed and air-conditioned. That means your evening does not depend on the weather. Whether it is a hot afternoon or a rainy night in Bengaluru, the seating stays comfortable."
      },
      {
        "type": "p",
        "text": "There are about 80 seats in the room. You will find booth seating with orange tables under hanging bulbs, high tables with stools near the lit logo bar, and blue neon lines across the ceiling. It is a retro pub that still feels relaxed enough for a long conversation."
      },
      {
        "type": "h2",
        "text": "Food that keeps going late"
      },
      {
        "type": "p",
        "text": "A late evening at a pub in Electronic City is better with proper food, and the kitchen here leads with Kerala plates. The kitchen sits next to the taps, so starters keep coming while the beer is poured."
      },
      {
        "type": "p",
        "text": "If you want something to share, the seafood and ghee roasts are a natural fit. Prawns Ghee Roast, Prawns Pepper Fry, Chilli Fish and Chicken Ghee Roast are the plates that sell most with a beer bucket on a Friday night. For a full meal, the Kerala Style Chicken Biryani is the bestseller, and the Coconut Fish Curry and Naadan Chicken Curry are popular with groups."
      },
      {
        "type": "p",
        "text": "Vegetarian starters such as Dragon Paneer, Babycorn Chilli and Mushroom Chilli are on the card as well. You can see every dish on the [menu page](/menu)."
      },
      {
        "type": "h2",
        "text": "Drinks for the table"
      },
      {
        "type": "p",
        "text": "The bar pours Flying Fox craft beer, along with cocktails and beer buckets for the table. The taproom also runs bucket offers and BOGO deals on selected drinks. The full drinks list is available on request, so ask the team what is pouring."
      },
      {
        "type": "h2",
        "text": "Getting there and getting home"
      },
      {
        "type": "p",
        "text": "Millennium Plaza is on Hosur Road in Hebbagodi, next to the Biocon campus. The nearest metro station is Biocon Hebbagodi on the Namma Metro Yellow Line, a short auto ride from the plaza."
      },
      {
        "type": "p",
        "text": "If you are driving, parking is available at Millennium Plaza. If you plan to drink, it is worth arranging a ride home in advance. Please drink responsibly. Legal drinking age applies."
      },
      {
        "type": "p",
        "text": "Full directions and a map are on the [visit page](/visit)."
      },
      {
        "type": "h2",
        "text": "How to book a table"
      },
      {
        "type": "p",
        "text": "Booking is done on WhatsApp. Send a message to +91 96321 41188 with:"
      },
      {
        "type": "ul",
        "items": [
          "The date you want to come",
          "The time you plan to arrive",
          "How many guests are coming"
        ]
      },
      {
        "type": "p",
        "text": "The team confirms on WhatsApp. The same number takes calls whenever the taproom is open. For a larger group, the party enquiry form on the [home page](/) works the same way: share the date, headcount and time, and the team will get back to you."
      },
      {
        "type": "p",
        "text": "You can also join the WhatsApp list for weekly offers, which is handy if you visit often."
      },
      {
        "type": "h2",
        "text": "A quick checklist for your late evening"
      },
      {
        "type": "p",
        "text": "Before you head out, run through this list:"
      },
      {
        "type": "ul",
        "items": [
          "Check Instagram for event nights if you want music till 1 AM",
          "Book on WhatsApp if you are coming Thursday to Saturday",
          "Plan your ride home or use the Biocon Hebbagodi metro",
          "Start with a ghee roast and a Flying Fox, then order the biryani"
        ]
      },
      {
        "type": "p",
        "text": "A late evening at a pub in Electronic City does not need much planning. At The 90s Club, the hours, indoor seating, and kitchen are already set up for it. All you need to bring is your group."
      }
    ],
  },
  {
    slug: "pub-in-electronic-city-kerala-food-flying-fox",
    title: "A Pub in Electronic City with Kerala Food and Flying Fox Craft Beer: What to Expect at The 90s Club",
    date: "2026-11-30",
    description: "Looking for a pub in Electronic City? The 90s Club pairs a Kerala kitchen with Flying Fox craft beer and 90s music at Millennium Plaza, Hebbagodi.",
    keyword: "pub in electronic city",
    cover: blogCover(photos.interiorNeon, "Inside The 90s Club, a pub in Electronic City, with blue neon lines on the ceiling, the lit logo bar and high tables with stools."),
    body: [
      {
        "type": "p",
        "text": "If you are looking for a pub in Electronic City that takes its food as seriously as its beer, The 90s Club is worth a look. It sits on the top floor of Millennium Plaza on Hosur Road in Hebbagodi, bringing together three things under one roof: a Kerala kitchen, Flying Fox craft beer on tap, and the music you grew up on."
      },
      {
        "type": "p",
        "text": "This guide walks you through what the place is like, what to order, and how to plan your first visit."
      },
      {
        "type": "h2",
        "text": "The idea behind The 90s Club"
      },
      {
        "type": "p",
        "text": "Two friends, Akhil Kumar and Sathish, opened The 90s Club in February 2026. Their idea was simple. They wanted the music they grew up on, the Kerala food they missed in Electronic City, and a taproom where a Thursday night can run late."
      },
      {
        "type": "p",
        "text": "That idea shows up everywhere in the room. From the boombox booth to the cassette-wall art, the decor nods to that decade. It feels like a retro pub, but the kitchen is what keeps people coming back."
      },
      {
        "type": "h2",
        "text": "What makes this pub in Electronic City different"
      },
      {
        "type": "p",
        "text": "Electronic City has plenty of places for a pint. Far fewer serve a proper Kerala chicken biryani, a coconut fish curry or a prawn ghee roast done right. The 90s Club leads with those plates and backs them up with North Indian curries and Chinese favourites for the rest of the table."
      },
      {
        "type": "p",
        "text": "Here is a quick look at what you will find:"
      },
      {
        "type": "table",
        "head": [
          "What you get",
          "Details from the venue"
        ],
        "rows": [
          [
            "Kitchen",
            "Kerala plates first, plus North Indian and Chinese"
          ],
          [
            "Bar",
            "Flying Fox craft beer on tap, cocktails and beer buckets"
          ],
          [
            "Seating",
            "About 80 seats in a fully enclosed, air-conditioned room"
          ],
          [
            "Location",
            "Top floor of Millennium Plaza, Hosur Road, Hebbagodi"
          ],
          [
            "Parking",
            "Available at Millennium Plaza"
          ],
          [
            "Menu",
            "Veg and non-veg"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "The beer: Flying Fox on tap"
      },
      {
        "type": "p",
        "text": "The bar pours Flying Fox craft beer, with cocktails and a bucket deal built for a table of friends. The taproom also runs bucket offers and BOGO deals on selected drinks. The full drinks list is shared on request, so ask the team what is pouring when you arrive."
      },
      {
        "type": "p",
        "text": "Because the kitchen sits right next to the taps, Kerala starters keep coming while you drink. That makes it an easy choice for an evening that starts with one pint and turns into dinner."
      },
      {
        "type": "h2",
        "text": "The food: Kerala plates that pair with a pint"
      },
      {
        "type": "p",
        "text": "Kerala dishes lead the menu. The Kerala Style Chicken Biryani is the bestseller, made with short-grain rice and slow-cooked chicken and served with curry and flatbread. Coconut Fish Curry, Naadan Chicken Curry and Chicken Stew round out the signature plates."
      },
      {
        "type": "p",
        "text": "If you prefer something to share with your beer, the seafood and ghee roasts are a strong start. Prawns Ghee Roast, Prawns Pepper Fry, Chilli Fish and Chicken Ghee Roast are the plates that sell most with a beer bucket on a Friday night."
      },
      {
        "type": "p",
        "text": "Vegetarians are covered too. The veg starters include Dragon Paneer, Crispy Corn, Mushroom Pepper Dry and Gobi Manchurian, and the mains include Paneer Butter Masala, Dal Tadka and Kadai Paneer. You can browse every section on the [full menu](/menu) or read more about the kitchen on the [Kerala food page](/kerala-food)."
      },
      {
        "type": "h2",
        "text": "The atmosphere: 90s music and a retro room"
      },
      {
        "type": "p",
        "text": "The 90s Club is a retro taproom at heart. The music you grew up on plays through the night, and the music corner has a boombox-print DJ booth and a disco-ball mural. On event nights, the taproom stays open till 1 AM."
      },
      {
        "type": "p",
        "text": "Event nights are announced on Instagram at @the90sclubretropub, so follow the page if you want to plan around them."
      },
      {
        "type": "h2",
        "text": "Planning your visit"
      },
      {
        "type": "p",
        "text": "The 90s Club is open daily from 12 PM to 12 AM, and till 1 AM on event nights. Thursday to Saturday are the busy nights, so it helps to book ahead if you are coming with a group."
      },
      {
        "type": "p",
        "text": "Getting there is simple. Millennium Plaza is on Hosur Road, next to the Biocon campus. The nearest metro station is Biocon Hebbagodi on the Namma Metro Yellow Line, a short auto ride away. Parking is available at the plaza if you are driving."
      },
      {
        "type": "p",
        "text": "To book a table, send a WhatsApp message to +91 96321 41188 with your date, time and number of guests. The same number takes calls. You can find the map, hours and directions on the [visit page](/visit)."
      },
      {
        "type": "h2",
        "text": "Is it the right pub in Electronic City for you?"
      },
      {
        "type": "p",
        "text": "If you want craft beer with real Kerala food, a retro room and 90s music, The 90s Club fits the bill. It works for a quiet weeknight pint, a long dinner with friends, or a team evening after work."
      },
      {
        "type": "p",
        "text": "Start with the biryani or a ghee roast, order a Flying Fox, and you will see why the club draws guests from Electronic City, Hebbagodi and Anantha Nagar. Head to the [home page](/) for a full look at the club before you go."
      },
      {
        "type": "p",
        "text": "Please drink responsibly. Legal drinking age applies."
      }
    ],
  },
];

export const PUBLIC_POST_SLUGS = new Set([
  "pub-in-electronic-city-kerala-food-flying-fox",
  "pub-in-electronic-city-late-evenings",
]);

export const publishedPosts = posts.filter((post) => PUBLIC_POST_SLUGS.has(post.slug));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getPublishedPost(slug: string) {
  return publishedPosts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function wordsIn(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Word count from the post body, used for the card reading time. */
export function postWordCount(post: Post) {
  return post.body.reduce((total, block) => {
    if (block.type === "h2" || block.type === "p") return total + wordsIn(block.text);
    if (block.type === "ul" || block.type === "ol") return total + wordsIn(block.items.join(" "));
    if (block.type === "table") return total + wordsIn([...block.head, ...block.rows.flat()].join(" "));
    return total;
  }, 0);
}

export function minutesToRead(post: Post) {
  return Math.max(1, Math.round(postWordCount(post) / 220));
}

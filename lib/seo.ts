/** Per-route titles and descriptions. Titles stay at or under 60 characters, descriptions at or under 155. */

export const seo = {
  home: {
    title: "Pub & Restaurant in Electronic City | The 90s Club",
    description:
      "Retro pub and restobar in Electronic City, Hebbagodi. Kerala biryani, seafood, Flying Fox craft beer, indoor AC rooftop. Open daily 12 PM to 12 AM.",
    path: "/",
  },
  menu: {
    title: "Non Veg Restaurant Menu in Electronic City | The 90s Club",
    description:
      "Non-veg menu at The 90s Club, Electronic City: Chicken 65 ₹309, Prawns Ghee Roast ₹359, Kerala Chicken Biryani ₹349, Coconut Fish Curry ₹389. Veg too.",
    path: "/menu",
  },
  kerala: {
    title: "Kerala Restaurant in Electronic City | The 90s Club Kitchen",
    description:
      "Kerala restaurant in Electronic City: chicken biryani ₹349, coconut fish curry, naadan chicken curry, prawn ghee roast and Flying Fox craft beer.",
    path: "/kerala-food",
  },
  visit: {
    title: "Pub in Hebbagodi, Hosur Road | The 90s Club, E-City",
    description:
      "Pub in Hebbagodi on Hosur Road, near E-City Phase 1, Huskur Gate and Biocon Hebbagodi metro. Millennium Plaza, 560100. Call +91 96321 41188.",
    path: "/visit",
  },
} as const;

import img1 from "./images/tour-1.jpeg";
import img2 from "./images/tour-2.jpeg";
import img3 from "./images/tour-3.jpeg";
import img4 from "./images/tour-4.jpeg";

export const pageLinks = [
  { id: 1, text: "home", href: "#home" },
  { id: 2, text: "about", href: "#about" },
  { id: 3, text: "services", href: "#services" },
  { id: 4, text: "tours", href: "#tours" },
];

export const socialLinks = [
  { id: 1, href: "https://www.twitter.com", icon: "fab fa-facebook" },
  { id: 2, href: "https://www.twitter.com", icon: "fab fa-twitter" },
  { id: 3, href: "https://www.twitter.com", icon: "fab fa-squarespace" },
];

export const services = [
  {
    id: 1,
    icon: "fas fa-wallet fa-fw",
    title: "saving money",
    text: "We compare trusted hotels, transport, and local partners so your trip stays memorable without stretching your budget.",
  },

  {
    id: 2,
    icon: "fas fa-tree fa-fw",
    title: "endless hiking",
    text: "From gentle nature walks to full-day mountain trails, our guides choose routes that match your pace and experience.",
  },

  {
    id: 3,
    icon: "fas fa-socks fa-fw",
    title: "amazing comfort",
    text: "We handle lodging, transfers, meals, and daily logistics so you can focus on the view, the culture, and the people.",
  },
];

export const tours = [
  {
    id: 1,
    img: img1,
    title: "Tibet Adventure",
    date: "august 26th, 2020",
    country: "china",
    duration: 6,
    cost: 2100,
    info: "Journey across high-altitude monasteries, turquoise lakes, and quiet mountain towns with time to acclimate and connect with local Tibetan culture.",
  },
  {
    id: 2,
    img: img2,
    title: "best of java",
    date: "october 1th, 2020",
    country: "indonesia",
    duration: 11,
    cost: 1400,
    info: "Discover Java's volcano trails, ancient temples, tea plantations, and street-food scenes on a balanced adventure built for curious travelers.",
  },
  {
    id: 3,
    img: img3,
    title: "explore hong kong",
    date: "september 15th, 2020",
    country: "hong kong",
    duration: 8,
    cost: 5000,
    info: "Experience Hong Kong beyond the skyline with harbor cruises, neighborhood food walks, island hikes, markets, and carefully selected boutique stays.",
  },
  {
    id: 4,
    img: img4,
    title: "kenya highlights",
    date: "december 5th, 2019",
    country: "kenya",
    duration: 20,
    cost: 3300,
    info: "Track wildlife across open savannahs, meet conservation guides, and unwind near the coast on a Kenya itinerary that blends safari and culture.",
  },
];

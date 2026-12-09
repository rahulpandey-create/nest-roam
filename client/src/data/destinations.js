/**
 * Shared destination data for the navbar dropdown and destination cards.
 *
 * TO ADD A DESTINATION:
 * 1. Add its image import above (if it should appear as a featured card).
 * 2. Add one object inside the relevant state's subDestinations array.
 *
 * TO ADD A STATE:
 * Add one object to this array. Leave subDestinations empty until its
 * destination pages are ready; the navbar will show "Coming soon".
 *
 * Keep every `link` aligned with an existing React Router route.
 */

import manaliImg from "../assets/manalis.webp";
import shimlaImg from "../assets/shimla.webp";
import kasolImg from "../assets/kasol.webp";
import spitiImg from "../assets/spiti.webp";
import dharamshalasummer from "../assets/dharamshalasummer.webp";
import aboutmcleodganj from "../assets/aboutmcleodganj.webp";

export const destinations = [
  {
    name: "Himachal Pradesh",
    slug: "himachal-pradesh",
    subDestinations: [
      {
        name: "Manali",
        slug: "manali",
        link: "/destinations/manali",
        description: "Adventure, nature & snow",
        image: manaliImg,
        featured: true,
      },
      {
        name: "Shimla",
        slug: "shimla",
        link: "/destinations/shimla",
        description: "Heritage & hill station charm",
        image: shimlaImg,
        featured: true,
      },
      {
        name: "Kasol",
        slug: "kasol",
        link: "/destinations/kasol",
        description: "Riverside stays & a laid-back vibe",
        image: kasolImg,
        featured: true,
      },
      {
        name: "Spiti Valley",
        slug: "spiti",
        link: "/destinations/spiti",
        description: "A high-altitude desert wonder",
        image: spitiImg,
        featured: true,
      },
      {
        name: "McLeod Ganj",
        slug: "mcleod-ganj",
        link: "/destinations/mcleod-ganj",
        description: "A vibrant town with rich cultural heritage",
        image: aboutmcleodganj,
        featured: true,
      },
      {
        name: "Dharamshala",
        slug: "dharamshala",
        link: "/destinations/dharamshala",
        description: "A serene town nestled in the Himalayas",
        image: dharamshalasummer,
        featured: true,
      },
    ],
  },
  { name: "Rajasthan", slug: "rajasthan", subDestinations: [] },
  { name: "Uttarakhand", slug: "uttarakhand", subDestinations: [] },
  { name: "Leh Ladakh", slug: "leh-ladakh", subDestinations: [] },
  { name: "Sikkim", slug: "sikkim", subDestinations: [] },
  { name: "Kerala", slug: "kerala", subDestinations: [] },
  { name: "Goa", slug: "goa", subDestinations: [] },
];

// Only destinations marked `featured: true` appear in TrendingDestinations.
export const featuredDestinations = destinations.flatMap((state) =>
  (state.subDestinations ?? []).filter((destination) => destination.featured)
);

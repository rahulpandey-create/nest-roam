/**
 * Shared destination data used by the navbar, destination cards and search.
 *
 * A region can either:
 * - expose a direct `link` when it has one destination landing page; or
 * - expose `subDestinations` when it contains separately implemented pages.
 *
 * Keep every `link` aligned with an existing React Router route.
 */

import manaliImg from "../assets/manalis.webp";
import shimlaImg from "../assets/shimla.webp";
import kasolImg from "../assets/kasol.webp";
import spitiImg from "../assets/spiti.webp";
import dharamshalasummer from "../assets/dharamshalasummer.webp";
import aboutmcleodganj from "../assets/aboutmcleodganj.webp";

// Dal Lake landscape photograph by Kreativeart, Wikimedia Commons.
// Licensed under CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
export const jammuKashmirImage =
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/Landscape_reflection_in_Dal_Lake%2C_Srinagar%2C_Kashmir%2C_India.jpg";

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
  {
    name: "Jammu & Kashmir",
    slug: "jammu-kashmir",
    link: "/destinations/jammu-kashmir",
    description: "Alpine meadows, lakes & Himalayan views",
    image: jammuKashmirImage,
    featured: true,
  },
  { name: "Rajasthan", slug: "rajasthan", subDestinations: [] },
  { name: "Uttarakhand", slug: "uttarakhand", subDestinations: [] },
  { name: "Leh Ladakh", slug: "leh-ladakh", subDestinations: [] },
  { name: "Sikkim", slug: "sikkim", subDestinations: [] },
  { name: "Kerala", slug: "kerala", subDestinations: [] },
  { name: "Goa", slug: "goa", subDestinations: [] },
];

// Featured entries appear in the destinations section on the homepage and
// the full destinations page. Directly linked regions and nested destinations
// are both supported.
export const featuredDestinations = destinations.flatMap((region) => [
  ...(region.featured && region.link ? [region] : []),
  ...(region.subDestinations ?? []).filter((destination) => destination.featured),
]);

// Destinations available in the homepage search selector.
export const selectableDestinations = destinations.flatMap((region) => [
  ...(region.link ? [region] : []),
  ...(region.subDestinations ?? []),
]);

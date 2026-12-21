import rajasthanJaipur from "../assets/coming-soon/rajasthan-jaipur-fort.webp";
import rajasthanJodhpur from "../assets/coming-soon/rajasthan-jodhpur-blue-city.webp";
import rajasthanJaisalmer from "../assets/coming-soon/rajasthan-jaisalmer-desert.webp";
import rajasthanUdaipur from "../assets/coming-soon/rajasthan-udaipur-palace.webp";

import {
  Camera,
  Compass,
  Landmark,
  Leaf,
  Mountain,
  Palmtree,
  Ship,
  Trees,
  Waves,
} from "lucide-react";

/**
 * Presentation and content data for the six unreleased destinations.
 * The supplied archive did not contain destination-specific photos for most
 * of these regions. Rajasthan uses local illustrative placeholder images;
 * the other destination image URLs are centralised below for easy replacement
 * with owned or licensed files under src/assets before production launch.
 */
export const comingSoonDestinations = [
  {
    name: "Rajasthan",
    slug: "rajasthan",
    region: "North-west India",
    eyebrow: "A royal journey through time",
    tagline: "Desert horizons, royal heritage and colourful old cities.",
    description:
      "Discover sandstone forts, grand palaces, blue lanes and desert sunsets. Our Rajasthan journeys are being curated now; package dates and bookings will be announced soon.",
    overview:
      "Rajasthan brings together the grandeur of its historic kingdoms and the warmth of its living traditions. From Jaipur's remarkable architecture to Jaisalmer's desert landscapes and Udaipur's lakeside setting, every stop has a story to tell.",
    heroImage: rajasthanJaipur,
    fallbackImage: "heritage",
    introImage: rajasthanUdaipur,
    metrics: [
      ["6+", "Signature cities"],
      ["Royal", "Heritage stays"],
      ["Desert", "Sunset experiences"],
    ],
    experiences: [
      { title: "Forts & Palaces", description: "Explore the architectural legacy of Jaipur, Jodhpur and Udaipur.", icon: Landmark },
      { title: "Desert Safaris", description: "Experience open dunes, desert camps and golden-hour views.", icon: Compass },
      { title: "Local Culture", description: "Discover craft bazaars, regional food and colourful traditions.", icon: Camera },
      { title: "Lakeside Retreats", description: "Slow down beside Udaipur's lakes and heritage waterfronts.", icon: Waves },
    ],
    attractions: [
      { name: "Jaipur", category: "Royal architecture", image: rajasthanJaipur, description: "Explore pink-hued streets, historic observatories and grand hilltop forts.", meta: "Amber Fort · Hawa Mahal" },
      { name: "Jaisalmer", category: "Desert landscapes", image: rajasthanJaisalmer, description: "Discover a golden sandstone city set against the Thar Desert.", meta: "Jaisalmer Fort · Sam Dunes" },
      { name: "Udaipur", category: "Lakeside heritage", image: rajasthanUdaipur, description: "Enjoy palace views, calm lakes and heritage lanes around the old city.", meta: "Lake Pichola · City Palace" },
      { name: "Jodhpur", category: "Blue city culture", image: rajasthanJodhpur, description: "Walk through blue-painted lanes beneath the mighty Mehrangarh Fort.", meta: "Mehrangarh Fort · Old City" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive in the Pink City", places: "Jaipur · Amber Fort · Hawa Mahal", description: "Begin with Jaipur's landmark architecture, old bazaars and a relaxed evening in the city." },
      { day: "DAY 02", title: "The Blue City & Desert Country", places: "Jodhpur · Mehrangarh · Old City", description: "Discover the old city lanes and the dramatic hilltop fort before continuing your Rajasthan journey." },
      { day: "DAY 03", title: "Golden Sands & Lakeside Calm", places: "Jaisalmer · Sam Dunes · Udaipur", description: "A suggested route finale combining desert scenery with the quieter lakeside atmosphere of Udaipur." },
    ],
    seasons: [
      ["Winter", "October – March", "Comfortable days for forts, cities and desert experiences."],
      ["Monsoon", "July – September", "A greener season for lakeside stays and scenic drives."],
      ["Summer", "April – June", "Hot afternoons; plan sightseeing for early mornings and evenings."],
    ],
    gallery: [
      { image: rajasthanJaisalmer, title: "Desert country" },
      { image: rajasthanUdaipur, title: "Royal architecture" },
      { image: rajasthanJodhpur, title: "Blue city lanes" },
    ],
    faqs: [
      ["When will Rajasthan packages be available?", "The Rajasthan itinerary is being prepared. Package dates and booking availability will be announced on this page."],
      ["How many days are suitable for Rajasthan?", "A multi-city trip usually needs around 6–9 days, depending on whether you include Jaipur, Jodhpur, Jaisalmer and Udaipur."],
      ["Can I register my interest now?", "Yes. Use the enquiry form and mention Rajasthan. The team can contact you when the package is released."],
    ],
    packageTitle: "Rajasthan Heritage & Desert Trail",
    packageSubtitle: "Forts, old cities and desert landscapes",
    packageRoute: "Jaipur · Jodhpur · Jaisalmer · Udaipur",
    packageDuration: "Itinerary in preparation",
    packageHighlights: ["Royal forts and palaces", "Desert landscapes", "Local food and heritage walks"],
  },
  {
    name: "Uttarakhand",
    slug: "uttarakhand",
    region: "Indian Himalayas",
    eyebrow: "Where the mountains meet the sacred rivers",
    tagline: "Quiet mountain towns, forest trails and river valleys.",
    description:
      "Explore the Himalayan landscapes of Uttarakhand, from peaceful hill towns to riverfronts, high mountain scenery and nature trails. Our travel plans are coming soon.",
    overview:
      "Known as Devbhoomi, Uttarakhand blends spiritual heritage with an extraordinary range of natural landscapes. From the Ganga at Rishikesh to the lakes of Nainital and the high Himalayan valleys, the region offers a rewarding mix of quiet escapes and outdoor experiences.",
    heroImage:
      "https://www.kumaontrip.com/10-days-kumaon-tour/images/4.jpg",
    fallbackImage: "mountain",
    introImage: "https://cdn.trekupindia.com/media/1769167718395-rishikesh.webp",
    metrics: [
      ["6+", "Hill getaways"],
      ["Himalayan", "Mountain scenery"],
      ["River", "Adventure escapes"],
    ],
    experiences: [
      { title: "Himalayan Views", description: "Wake up to forested slopes, alpine valleys and snow-covered peaks.", icon: Mountain },
      { title: "River Adventures", description: "Discover riverside towns and outdoor experiences around Rishikesh.", icon: Waves },
      { title: "Sacred Heritage", description: "Explore historic temples, pilgrimage routes and local traditions.", icon: Landmark },
      { title: "Forest Retreats", description: "Enjoy peaceful stays, nature walks and quiet mountain air.", icon: Trees },
    ],
    attractions: [
      { name: "Rishikesh", category: "River & spirituality", image: "https://cdn.trekupindia.com/media/1769167718395-rishikesh.webp", description: "A riverside town known for yoga, the Ganga and its lively ghats.", meta: "Ram Jhula · Triveni Ghat" },
      { name: "Nainital", category: "Lake district", image: "https://www.kumaontrip.com/10-days-kumaon-tour/images/4.jpg", description: "A classic hill escape shaped by a serene lake and surrounding hills.", meta: "Naini Lake · Snow View" },
      { name: "Mussoorie", category: "Hill station", image: "https://helloindiatravels.com/frontend/assets/img/seasons/Uttarakhand.jpg", description: "Explore misty viewpoints, hillside walks and colonial-era charm.", meta: "Mall Road · Kempty Falls" },
      { name: "Valley of Flowers", category: "Alpine nature", image: "https://helloindiatravels.com/frontend/assets/img/seasons/Uttarakhand.jpg", description: "A high-altitude valley celebrated for its seasonal alpine blooms.", meta: "Chamoli · Govindghat" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive in the Foothills", places: "Dehradun · Rishikesh", description: "Settle into the foothills and enjoy a relaxed riverside introduction to Uttarakhand." },
      { day: "DAY 02", title: "Lakeside & Hill Towns", places: "Nainital · Bhimtal", description: "Discover the Kumaon lake region, scenic viewpoints and easy nature walks." },
      { day: "DAY 03", title: "A Mountain Farewell", places: "Mussoorie · Local Markets", description: "Enjoy a final mountain morning and explore local markets before departure." },
    ],
    seasons: [
      ["Spring", "March – April", "Pleasant temperatures and clear days for sightseeing."],
      ["Summer", "May – June", "A popular period for hill stations and outdoor escapes."],
      ["Autumn", "September – November", "Fresh mountain views after the monsoon season."],
    ],
    gallery: [
      { image: "https://www.kumaontrip.com/10-days-kumaon-tour/images/4.jpg", title: "Nainital lake" },
      { image: "https://helloindiatravels.com/frontend/assets/img/seasons/Uttarakhand.jpg", title: "Himalayan country" },
      { image: "https://cdn.trekupindia.com/media/1769167718395-rishikesh.webp", title: "Rishikesh riverfront" },
    ],
    faqs: [
      ["When will Uttarakhand packages be available?", "The routes and travel details are being prepared. Package release information will be shared here."],
      ["What is the best time to visit Uttarakhand?", "March to June and September to November are commonly preferred for many hill-station and nature trips. Conditions vary by altitude and route."],
      ["Can the itinerary include both hill stations and Rishikesh?", "The final route is not confirmed yet. You can mention your preferred places in the enquiry form."],
    ],
    packageTitle: "Uttarakhand Hills & River Escape",
    packageSubtitle: "Hill towns, riverside charm and nature trails",
    packageRoute: "Rishikesh · Mussoorie · Nainital",
    packageDuration: "Itinerary in preparation",
    packageHighlights: ["Scenic hill-station stays", "Riverside experiences", "Flexible sightseeing route"],
  },
  {
    name: "Leh Ladakh",
    slug: "leh-ladakh",
    region: "Trans-Himalayan region",
    eyebrow: "A journey into the high Himalayas",
    tagline: "High-altitude roads, stark mountains and extraordinary skies.",
    description:
      "A journey through dramatic mountain passes, high-altitude lakes and Ladakh's distinctive culture is in the works. Package details will be announced soon.",
    overview:
      "Ladakh is a region of vast open valleys, rugged high-altitude terrain and remarkable cultural heritage. From the old lanes of Leh to the still waters of Pangong and the dunes of Nubra, the landscape feels unlike anywhere else in India.",
    heroImage: "https://www.bruisedpassports.com/wp-content/uploads/2016/07/Leh-Ladakh-Road-Trip-India-Itinerary-Planning-134-1024x684.jpg",
    fallbackImage: "mountain",
    introImage: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808",
    metrics: [
      ["High-altitude", "Mountain routes"],
      ["Blue", "Alpine lakes"],
      ["Culture", "Monasteries & villages"],
    ],
    experiences: [
      { title: "Mountain Passes", description: "Take in wide-open horizons and spectacular high-altitude roads.", icon: Mountain },
      { title: "Alpine Lakes", description: "Experience the still, shifting colours of Ladakh's remote lakes.", icon: Waves },
      { title: "Monastery Culture", description: "Discover Buddhist monasteries, local communities and heritage.", icon: Landmark },
      { title: "Desert Valleys", description: "Explore the rare meeting of cold desert terrain and snow peaks.", icon: Compass },
    ],
    attractions: [
      { name: "Pangong Lake", category: "High-altitude lake", image: "https://www.bruisedpassports.com/wp-content/uploads/2016/07/Leh-Ladakh-Road-Trip-India-Itinerary-Planning-134-1024x684.jpg", description: "A striking high-altitude lake surrounded by dramatic mountain ranges.", meta: "Changthang · Lake views" },
      { name: "Nubra Valley", category: "Cold desert", image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", description: "A broad valley known for mountain desert scenery and changing landscapes.", meta: "Hunder · Diskit" },
      { name: "Leh", category: "Culture & heritage", image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", description: "Discover the old town, traditional architecture and mountain views around Leh.", meta: "Leh Palace · Shanti Stupa" },
      { name: "Tso Moriri", category: "Remote lake", image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", description: "A quieter high-altitude lake set amid the wide landscapes of Changthang.", meta: "Changthang plateau" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive & Acclimatise in Leh", places: "Leh · Local Market", description: "Keep the first day gentle and allow time to adjust to the altitude before sightseeing." },
      { day: "DAY 02", title: "Explore the Nubra Route", places: "Khardung La · Nubra Valley", description: "Travel through dramatic mountain terrain and discover the valley's unique landscapes." },
      { day: "DAY 03", title: "A Lakeside Himalayan Finale", places: "Pangong Lake · Return Route", description: "Experience the vast open setting of a high-altitude lake, subject to route and weather conditions." },
    ],
    seasons: [
      ["Summer", "May – September", "The most practical period for many road routes, subject to local conditions."],
      ["Autumn", "September – October", "Cooler days, crisp views and a shorter travel window."],
      ["Winter", "November – March", "Severe cold and route restrictions; only specialised winter plans are suitable."],
    ],
    gallery: [
      { image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", title: "Ladakh landscapes" },
      { image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", title: "Prayer flags & lake" },
      { image: "https://b2bzend.s3.ap-south-1.amazonaws.com/img/162492/package/images/ladakh-package-for-couple_1756625808", title: "High mountain country" },
    ],
    faqs: [
      ["When will Ladakh tours be available?", "The route, operating dates and logistics are being reviewed. Booking availability will be announced once finalised."],
      ["Is acclimatisation included in the trip plan?", "The final itinerary will account for altitude and local travel guidance. Please do not plan high-altitude activity without appropriate acclimatisation."],
      ["Are the mountain routes guaranteed to be open?", "No. High-altitude roads and lake access depend on weather, local administration and road conditions."],
    ],
    packageTitle: "Leh Ladakh High-Altitude Explorer",
    packageSubtitle: "Mountain passes, monasteries and alpine lakes",
    packageRoute: "Leh · Nubra Valley · Pangong Lake",
    packageDuration: "Route and acclimatisation plan in preparation",
    packageHighlights: ["High-altitude lake landscapes", "Monastery and local culture", "Road journey subject to conditions"],
  },
  {
    name: "Sikkim",
    slug: "sikkim",
    imageCredit: {
      text: "Tsomgo Lake photo: Rajani Gairshail / Wikimedia Commons (CC BY-SA 4.0)",
      url: "https://commons.wikimedia.org/wiki/File:Tsomgo_Lake_(Changu_Lake),_East_Sikkim,2.jpg",
    },
    region: "Eastern Himalayas",
    eyebrow: "A quieter side of the Himalayas",
    tagline: "Green valleys, mountain views and peaceful monasteries.",
    description:
      "Discover Sikkim's mountain scenery, lively hill towns and rich cultural heritage. Our Eastern Himalayan journey is being planned and will be announced soon.",
    overview:
      "From Gangtok's hillside streets to the high-altitude lakes and valleys of North Sikkim, this small Himalayan state offers an extraordinary variety of scenery and experiences. Local culture, monasteries and mountain views make every journey feel distinctive.",
    heroImage: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Tsomgo_Lake_%28Changu_Lake%29%2C_East_Sikkim%2C2.jpg",
    fallbackImage: "mountain",
    introImage: "https://backend.traviyo.com/Images/Packages/Ankur_72919/638778188135613555_temp.jpg",
    metrics: [
      ["Eastern", "Himalayan scenery"],
      ["Alpine", "Lakes & valleys"],
      ["Culture", "Monasteries & markets"],
    ],
    experiences: [
      { title: "Mountain Viewpoints", description: "Look out towards the high peaks of the Eastern Himalayas.", icon: Mountain },
      { title: "Alpine Lakes", description: "Visit glacial lakes set among rugged high-altitude slopes.", icon: Waves },
      { title: "Monastery Trails", description: "Explore Buddhist heritage and colourful monastery architecture.", icon: Landmark },
      { title: "Green Valleys", description: "Enjoy forested hills, waterfalls and quiet nature walks.", icon: Leaf },
    ],
    attractions: [
      { name: "Tsomgo Lake", category: "Sacred alpine lake", image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Tsomgo_Lake_%28Changu_Lake%29%2C_East_Sikkim%2C2.jpg", description: "A high-altitude glacial lake surrounded by steep mountain slopes.", meta: "East Sikkim · Permit area" },
      { name: "Gangtok", category: "Hill town & culture", image: "https://backend.traviyo.com/Images/Packages/Ankur_72919/638778188135613555_temp.jpg", description: "A hillside capital with mountain-facing viewpoints and lively local streets.", meta: "MG Marg · Enchey Monastery" },
      { name: "Yumthang Valley", category: "Alpine valley", image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Tsomgo_Lake_%28Changu_Lake%29%2C_East_Sikkim%2C2.jpg", description: "A high valley with seasonal flowers, mountain streams and snow peaks.", meta: "North Sikkim" },
      { name: "Pelling", category: "Mountain views", image: "https://storage.googleapis.com/nature-beyond.appspot.com/Gangtok-town-twilight-North-Sikkim_1678114989906.JPG", description: "A peaceful base for mountain views, heritage sites and nature escapes.", meta: "West Sikkim · Kanchenjunga views" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive in Gangtok", places: "Gangtok · MG Marg", description: "Arrive in the hill capital and enjoy an easy introduction to the town and its mountain setting." },
      { day: "DAY 02", title: "Lakes & High Mountain Roads", places: "Tsomgo Lake · Nathula area", description: "Explore the high-altitude lake region, subject to permits and road conditions." },
      { day: "DAY 03", title: "Valleys & Monastery Heritage", places: "Pelling · Local Monastery", description: "Discover quieter mountain scenery and Sikkim's distinctive cultural heritage." },
    ],
    seasons: [
      ["Spring", "March – May", "Flowers, clearer days and pleasant temperatures in many regions."],
      ["Autumn", "October – November", "Often a good period for mountain views and sightseeing."],
      ["Winter", "December – February", "Cold conditions and possible snow at higher elevations."],
    ],
    gallery: [
      { image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Tsomgo_Lake_%28Changu_Lake%29%2C_East_Sikkim%2C2.jpg", title: "Tsomgo Lake" },
      { image: "https://backend.traviyo.com/Images/Packages/Ankur_72919/638778188135613555_temp.jpg", title: "Gangtok city" },
      { image: "https://storage.googleapis.com/nature-beyond.appspot.com/Gangtok-town-twilight-North-Sikkim_1678114989906.JPG", title: "Gangtok at dusk" },
    ],
    faqs: [
      ["When is the best time to visit Sikkim?", "Spring and autumn are commonly favoured for comfortable sightseeing and clearer mountain views. Weather varies by altitude."],
      ["Are permits required for all destinations?", "Some border and protected areas require permits and may have additional entry conditions. The final itinerary will clarify requirements."],
      ["When will Sikkim packages open?", "The itinerary is being planned. Register your interest and the team can share updates when details are finalised."],
    ],
    packageTitle: "Sikkim Valleys & Monastery Trail",
    packageSubtitle: "Mountain towns, lakes and Eastern Himalayan culture",
    packageRoute: "Gangtok · Tsomgo Lake · Pelling",
    packageDuration: "Route and permit plan in preparation",
    packageHighlights: ["Mountain and lake viewpoints", "Monastery and local culture", "Scenic valley drives"],
  },
  {
    name: "Kerala",
    slug: "kerala",
    region: "South-west India",
    eyebrow: "Slow down in God's Own Country",
    tagline: "Backwaters, green hills and a relaxed coastal rhythm.",
    description:
      "Experience Kerala's palm-lined backwaters, tea-growing hills and heritage waterfronts through a future Nestroam journey. Packages are coming soon.",
    overview:
      "Kerala is a destination of gentle contrasts: quiet waterways and houseboats, cool highland tea estates, beaches shaded by palms and historic trading towns. Our upcoming route is being planned to balance these different landscapes at an easy pace.",
    heroImage: "https://hurryupcabs.com/images/city_route_images/alleppey-to-munnar-taxi-web.webp",
    fallbackImage: "coast",
    introImage: "https://static.wixstatic.com/media/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg/v1/fill/w_1000%2Ch_750%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg",
    metrics: [
      ["Backwaters", "Slow travel"],
      ["Munnar", "Tea country"],
      ["Coast", "Palm-lined beaches"],
    ],
    experiences: [
      { title: "Backwater Cruises", description: "Glide through quiet waterways lined with palms and village life.", icon: Ship },
      { title: "Tea Country", description: "Explore cool hill roads and rolling tea-growing landscapes.", icon: Leaf },
      { title: "Coastal Days", description: "Enjoy beaches, seafood and relaxed seaside towns.", icon: Waves },
      { title: "Heritage Streets", description: "Discover historic waterfronts, markets and layered local culture.", icon: Landmark },
    ],
    attractions: [
      { name: "Alleppey", category: "Backwaters", image: "https://static.wixstatic.com/media/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg/v1/fill/w_1000%2Ch_750%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg", description: "A relaxed base for houseboat journeys through Kerala's backwater network.", meta: "Houseboats · Canals" },
      { name: "Munnar", category: "Tea-covered hills", image: "https://hurryupcabs.com/images/city_route_images/alleppey-to-munnar-taxi-web.webp", description: "A highland retreat known for tea gardens, misty viewpoints and cool weather.", meta: "Tea estates · Viewpoints" },
      { name: "Kochi", category: "Heritage waterfront", image: "https://hurryupcabs.com/images/city_route_images/alleppey-to-munnar-taxi-web.webp", description: "Explore an atmospheric port city shaped by centuries of maritime exchange.", meta: "Fort Kochi · Chinese nets" },
      { name: "Varkala", category: "Coastal escape", image: "https://hurryupcabs.com/images/city_route_images/alleppey-to-munnar-taxi-web.webp", description: "Relax along cliff-top paths and a beach framed by the Arabian Sea.", meta: "Cliff walk · Beach" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive on the Coast", places: "Kochi · Fort Kochi", description: "Begin with a gentle introduction to Kerala's heritage waterfront and local food culture." },
      { day: "DAY 02", title: "Into the Tea Hills", places: "Munnar · Tea Estates", description: "Travel inland through changing scenery to the cool highland landscapes around Munnar." },
      { day: "DAY 03", title: "Backwater Slow Travel", places: "Alleppey · Backwaters", description: "Enjoy the calmer pace of Kerala's waterways before departure." },
    ],
    seasons: [
      ["Winter", "October – February", "Comfortable weather for backwaters, beaches and sightseeing."],
      ["Summer", "March – May", "Warmer conditions on the coast; hill stations offer cooler retreats."],
      ["Monsoon", "June – September", "Lush landscapes and a rainy-season atmosphere; plan around weather."],
    ],
    gallery: [
      { image: "https://static.wixstatic.com/media/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg/v1/fill/w_1000%2Ch_750%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg", title: "Kerala backwaters" },
      { image: "https://hurryupcabs.com/images/city_route_images/alleppey-to-munnar-taxi-web.webp", title: "Munnar tea hills" },
      { image: "https://static.wixstatic.com/media/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg/v1/fill/w_1000%2Ch_750%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/3463fe_5cbac06b822d4435b7ef4274f8957766~mv2.jpg", title: "Palm-lined waterways" },
    ],
    faqs: [
      ["How many days are enough for Kerala?", "A first trip often needs 5–8 days to combine a hill station, backwaters and a coastal or heritage stop."],
      ["When will Kerala packages be available?", "The route and travel details are being prepared. The package will be marked available only after final confirmation."],
      ["Can the trip include Munnar and Alleppey?", "Those destinations are being considered for the upcoming route. Share your preferences through the enquiry form."],
    ],
    packageTitle: "Kerala Backwaters & Tea Country",
    packageSubtitle: "A relaxed journey from the hills to the waterways",
    packageRoute: "Kochi · Munnar · Alleppey",
    packageDuration: "Route in preparation",
    packageHighlights: ["Tea estate landscapes", "Backwater experience", "Heritage and coastal stops"],
  },
  {
    name: "Goa",
    slug: "goa",
    region: "Western coast of India",
    eyebrow: "Sunshine, heritage and the slow coast",
    tagline: "Coastal escapes, heritage lanes and laid-back days.",
    description:
      "A Goa escape featuring beautiful beaches, local food, heritage streets and relaxed coastal experiences is coming soon.",
    overview:
      "Goa offers much more than a beach break. Its coastline changes from lively northern stretches to quieter southern coves, while old neighbourhoods, Portuguese-era architecture and local markets add depth to a coastal getaway.",
    heroImage: "https://eu-images.contentstack.com/v3/assets/blt7d97d569bd055024/blt1198e9fe72a8bf90/649ea451a6300cc4b21b78ee/indien-goa-palolem-strand-t-498866620.jpg",
    fallbackImage: "coast",
    introImage: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg",
    metrics: [
      ["Coastline", "Beach escapes"],
      ["Heritage", "Old Goa & villages"],
      ["Easy pace", "Food & local culture"],
    ],
    experiences: [
      { title: "Beach Days", description: "Choose between lively stretches, quiet coves and sunset walks.", icon: Waves },
      { title: "Heritage Trails", description: "Explore old churches, colourful lanes and historic neighbourhoods.", icon: Landmark },
      { title: "Local Flavours", description: "Discover coastal cuisine, markets and relaxed cafés.", icon: Camera },
      { title: "Green Escapes", description: "Balance the coast with inland villages and nature stops.", icon: Palmtree },
    ],
    attractions: [
      { name: "North Goa", category: "Coastal energy", image: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg", description: "Discover popular beaches, lively cafés and a vibrant coastal atmosphere.", meta: "Candolim · Anjuna" },
      { name: "South Goa", category: "Quieter beaches", image: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg", description: "Enjoy softer-paced beach days, palm-fringed coves and relaxed stays.", meta: "Palolem · Agonda" },
      { name: "Old Goa", category: "History & heritage", image: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg", description: "Explore landmark churches and the region's layered architectural history.", meta: "Basilica of Bom Jesus · Se Cathedral" },
      { name: "Fontainhas", category: "Colourful old quarter", image: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg", description: "Walk through narrow lanes lined with distinctive heritage homes.", meta: "Panaji · Latin Quarter" },
    ],
    itinerary: [
      { day: "DAY 01", title: "Arrive & Explore the Coast", places: "Panaji · North Goa", description: "Settle in and enjoy an easy first look at the coastline and nearby neighbourhoods." },
      { day: "DAY 02", title: "Heritage & Local Flavours", places: "Old Goa · Fontainhas", description: "Discover historic landmarks, colourful lanes and the local food scene." },
      { day: "DAY 03", title: "A Slower Beach Day", places: "South Goa · Palolem area", description: "Enjoy a more relaxed coastal setting before departure." },
    ],
    seasons: [
      ["Winter", "November – February", "Comfortable weather for beaches, heritage walks and outdoor dining."],
      ["Monsoon", "June – September", "Lush green landscapes and rain; beach activities may be limited."],
      ["Shoulder season", "March – May", "Hotter and quieter; plan outdoor time for mornings and evenings."],
    ],
    gallery: [
      { image: "https://eu-images.contentstack.com/v3/assets/blt7d97d569bd055024/blt1198e9fe72a8bf90/649ea451a6300cc4b21b78ee/indien-goa-palolem-strand-t-498866620.jpg", title: "Palolem Beach" },
      { image: "https://www.reisgraag.nl/pictures/Landen/India/foto_Goa_India.jpg/onaangepast_Goa_India.jpg", title: "Palm-lined beaches" },
      { image: "https://eu-images.contentstack.com/v3/assets/blt7d97d569bd055024/blt1198e9fe72a8bf90/649ea451a6300cc4b21b78ee/indien-goa-palolem-strand-t-498866620.jpg", title: "Coastal escape" },
    ],
    faqs: [
      ["When is the best time to visit Goa?", "November to February is generally popular for comfortable beach weather. Monsoon travel has a different atmosphere and some activities may be affected."],
      ["Will the Goa package include both North and South Goa?", "The route is being developed. Mention your preferred areas in the enquiry form so the team can consider them."],
      ["Can I book the package now?", "No. The package is currently Coming Soon and is not open for booking."],
    ],
    packageTitle: "Goa Coast & Heritage Escape",
    packageSubtitle: "Beach time, historic quarters and local flavours",
    packageRoute: "North Goa · Panaji · Old Goa · South Goa",
    packageDuration: "Route in preparation",
    packageHighlights: ["Coastal stays", "Heritage and culture", "Flexible beach time"],
  },
];

export const getComingSoonDestination = (slug) =>
  comingSoonDestinations.find((destination) => destination.slug === slug) ?? null;

export const getComingSoonPackage = (slug) => {
  const destination = getComingSoonDestination(slug);
  if (!destination) return null;
  return {
    ...destination,
    packageSlug: destination.slug,
    destinationLink: `/destinations/${destination.slug}`,
    packageLink: `/tour-packages/${destination.slug}`,
    status: "coming-soon",
  };
};

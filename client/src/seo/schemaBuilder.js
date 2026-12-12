/**
 * Shared JSON-LD builder used by both the browser and the static SEO-page
 * generator. Keeping one implementation prevents crawler HTML and client
 * navigation from publishing different structured data.
 */

const DESTINATIONS = [
  { name: "Manali", path: "/destinations/manali" },
  { name: "Shimla", path: "/destinations/shimla" },
  { name: "Kasol", path: "/destinations/kasol" },
  { name: "Spiti Valley", path: "/destinations/spiti" },
  { name: "Mcleod Ganj", path: "/destinations/mcleod-ganj" },
  { name: "Dharamshala", path: "/destinations/dharamshala" },
  { name: "Jammu & Kashmir", path: "/destinations/jammu-kashmir" },
];

const TOUR_PACKAGES = [
  {
    name: "Manali Mountain Escape",
    path: "/tour-packages/manali",
    destination: "Manali",
  },
  {
    name: "Shimla & Kufri Retreat",
    path: "/tour-packages/shimla",
    destination: "Shimla",
    price: 12999,
  },
  {
    name: "Kasol Valley Getaway",
    path: "/tour-packages/kasol",
    destination: "Kasol",
  },
  {
    name: "Spiti Valley Expedition",
    path: "/tour-packages/spiti",
    destination: "Spiti Valley",
  },
  {
    name: "Jammu & Kashmir Escape",
    path: "/tour-packages/jammu-kashmir",
    destination: "Jammu & Kashmir",
  },
];

const normalizePath = (pathname = "/") => {
  if (!pathname || pathname === "/") return "/";
  return `/${pathname.replace(/^\/+|\/+$/g, "").toLowerCase()}`;
};

const absoluteUrl = (path, siteUrl) => new URL(path || "/", `${siteUrl.replace(/\/$/, "")}/`).toString();

const listNode = (id, name, entries, siteUrl, asTrips = false) => ({
  "@type": "ItemList",
  "@id": id,
  name,
  itemListElement: entries.map((entry, index) => {
    const url = absoluteUrl(entry.path, siteUrl);
    const listItem = {
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
    };
    if (asTrips) {
      listItem.item = {
        "@type": "TouristTrip",
        name: entry.name,
        url,
      };
    } else {
      listItem.url = url;
    }
    return listItem;
  }),
});

/** Build one JSON-LD graph for a known route. */
export function buildStructuredData(pathname = "/", config) {
  if (!config?.site || !config?.routes) return null;

  const route = normalizePath(pathname);
  const page = config.routes[route];
  if (!page) return null;

  const site = config.site;
  const siteUrl = site.url.replace(/\/$/, "");
  const pageUrl = absoluteUrl(route, siteUrl);
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const pageId = `${pageUrl === `${siteUrl}/` ? siteUrl : pageUrl}#webpage`;
  const imageId = `${pageUrl === `${siteUrl}/` ? siteUrl : pageUrl}#image`;
  const breadcrumbId = `${pageUrl === `${siteUrl}/` ? siteUrl : pageUrl}#breadcrumb`;
  const listId = `${pageUrl === `${siteUrl}/` ? siteUrl : pageUrl}#list`;
  const logoUrl = absoluteUrl(site.logo, siteUrl);
  const imageUrl = absoluteUrl(site.ogImage, siteUrl);
  const graph = [];

  const agency = {
    "@type": "TravelAgency",
    "@id": organizationId,
    name: site.name,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    image: imageUrl,
    description: site.description,
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.areaServed,
    },
  };
  if (site.telephone) agency.telephone = site.telephone;
  if (site.email) agency.email = site.email;
  if (Array.isArray(site.sameAs) && site.sameAs.length) agency.sameAs = site.sameAs;
  if (site.telephone || site.email) {
    agency.contactPoint = [{
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(site.telephone ? { telephone: site.telephone } : {}),
      ...(site.email ? { email: site.email } : {}),
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    }];
  }
  graph.push(agency);

  graph.push({
    "@type": "WebSite",
    "@id": websiteId,
    url: `${siteUrl}/`,
    name: site.name,
    publisher: { "@id": organizationId },
    inLanguage: "en-IN",
  });

  const pageType = page.schemaType === "destinationCollection" ||
    page.schemaType === "packageCollection"
    ? "CollectionPage"
    : page.schemaType === "about"
      ? "AboutPage"
      : page.schemaType === "contact"
        ? "ContactPage"
        : "WebPage";

  const pageNode = {
    "@type": pageType,
    "@id": pageId,
    url: pageUrl,
    name: page.title,
    description: page.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    primaryImageOfPage: { "@id": imageId },
  };
  if (page.breadcrumbs?.length) pageNode.breadcrumb = { "@id": breadcrumbId };
  graph.push(pageNode);

  graph.push({
    "@type": "ImageObject",
    "@id": imageId,
    url: imageUrl,
    contentUrl: imageUrl,
    width: 1400,
    height: 893,
    caption: page.ogImageAlt || `${site.name} - Himalayan travel`,
  });

  if (page.schemaType === "home") {
    const destinations = listNode(
      `${siteUrl}/#destinations`,
      "Himalayan destinations",
      DESTINATIONS,
      siteUrl,
    );
    graph.push(destinations);
    pageNode.mainEntity = { "@id": destinations["@id"] };
  }

  if (page.schemaType === "destinationCollection") {
    const destinations = listNode(
      listId,
      "Himalayan destinations",
      DESTINATIONS,
      siteUrl,
    );
    graph.push(destinations);
    pageNode.mainEntity = { "@id": listId };
  }

  if (page.schemaType === "destination") {
    const destinationId = `${pageUrl}#destination`;
    graph.push({
      "@type": "TouristDestination",
      "@id": destinationId,
      name: page.entityName,
      url: pageUrl,
      description: page.description,
      image: { "@id": imageId },
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: page.regionName || "Himachal Pradesh",
        containedInPlace: { "@type": "Country", name: "India" },
      },
    });
    pageNode.about = { "@id": destinationId };
  }

  if (page.schemaType === "packageCollection") {
    const packages = listNode(
      listId,
      "Himalayan tour packages",
      TOUR_PACKAGES,
      siteUrl,
      true,
    );
    graph.push(packages);
    pageNode.mainEntity = { "@id": listId };
  }

  if (page.schemaType === "tourPackage") {
    const tripId = `${pageUrl}#trip`;
    const destinationPath = `/destinations/${page.destinationSlug}`;
    const destinationUrl = absoluteUrl(destinationPath, siteUrl);
    const destinationId = `${destinationUrl}#destination`;
    const destinationPage = config.routes[destinationPath];

    // Reuse the same destination @id used by the destination's own page.
    graph.push({
      "@type": "TouristDestination",
      "@id": destinationId,
      name: page.destinationName,
      url: destinationUrl,
      ...(destinationPage?.description ? { description: destinationPage.description } : {}),
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: page.destinationRegion || "Himachal Pradesh",
        containedInPlace: { "@type": "Country", name: "India" },
      },
    });

    const trip = {
      "@type": "TouristTrip",
      "@id": tripId,
      name: page.entityName,
      url: pageUrl,
      description: page.description,
      image: { "@id": imageId },
      provider: { "@id": organizationId },
      itinerary: { "@id": destinationId },
    };
    // Only add a price when the corresponding package page visibly displays it.
    if (Number.isFinite(page.visiblePrice)) {
      trip.offers = {
        "@type": "Offer",
        price: page.visiblePrice,
        priceCurrency: "INR",
      };
    }
    graph.push(trip);
    pageNode.about = { "@id": tripId };
  }

  if (page.schemaType === "service") {
    const serviceId = `${pageUrl}#service`;
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: page.serviceName,
      serviceType: page.serviceType,
      url: pageUrl,
      description: page.description,
      provider: { "@id": organizationId },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Himachal Pradesh",
      },
    });
    pageNode.mainEntity = { "@id": serviceId };
  }

  if (page.schemaType === "about") {
    pageNode.mainEntity = { "@id": organizationId };
  }

  if (page.schemaType === "contact") {
    pageNode.mainEntity = { "@id": organizationId };
  }

  if (page.breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: page.breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path, siteUrl),
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}


function cleanSchemaText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function schemaImageUrl(path, siteUrl, apiBase = "") {
  if (!path) return "";
  const value = String(path).trim();
  if (/^https?:\/\//i.test(value)) return value;
  const normalizedPath = value.startsWith("/") ? value : `/${value}`;
  const base = normalizedPath.startsWith("/uploads/") && apiBase
    ? apiBase.replace(/\/$/, "")
    : siteUrl.replace(/\/$/, "");
  return `${base}${normalizedPath}`;
}

function schemaDate(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function schemaOrganization(site) {
  const siteUrl = site.url.replace(/\/$/, "");
  const agency = {
    "@type": "TravelAgency",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    url: `${siteUrl}/`,
    ...(site.logo ? { logo: { "@type": "ImageObject", url: absoluteUrl(site.logo, siteUrl) } } : {}),
    ...(site.ogImage ? { image: absoluteUrl(site.ogImage, siteUrl) } : {}),
    ...(site.description ? { description: site.description } : {}),
    ...(site.areaServed ? {
      areaServed: { "@type": "AdministrativeArea", name: site.areaServed },
    } : {}),
    ...(Array.isArray(site.sameAs) && site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };

  if (site.telephone || site.email) {
    agency.contactPoint = [{
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(site.telephone ? { telephone: site.telephone } : {}),
      ...(site.email ? { email: site.email } : {}),
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    }];
  }
  return agency;
}

function schemaLanguage(site) {
  return String(site.locale || "en-IN").replace(/_/g, "-");
}

/** Build the structured-data graph for a database-backed blog article. */
export function buildBlogSchema(blog = {}, canonicalUrl, options = {}) {
  const site = options.site;
  if (!site?.url || !cleanSchemaText(blog.title)) return null;

  const siteUrl = site.url.replace(/\/$/, "");
  const pageUrl = canonicalUrl || absoluteUrl(`/blogs/${encodeURIComponent(blog.slug || "")}`, siteUrl);
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${pageUrl}#webpage`;
  const blogPostingId = `${pageUrl}#blogposting`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const image = schemaImageUrl(blog.featured_image, siteUrl, options.apiBase);
  const description = cleanSchemaText(blog.meta_description || blog.excerpt);
  const published = schemaDate(blog.published_at || blog.created_at);
  const modified = schemaDate(blog.updated_at || blog.published_at || blog.created_at);
  const authorName = cleanSchemaText(blog.author_name || site.name);
  const tags = Array.isArray(blog.tags) ? blog.tags.map(cleanSchemaText).filter(Boolean) : [];

  const organization = schemaOrganization(site);
  const graph = [
    organization,
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: site.name,
      publisher: { "@id": organizationId },
      inLanguage: schemaLanguage(site),
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: pageUrl,
      name: cleanSchemaText(blog.meta_title || blog.title),
      ...(description ? { description } : {}),
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": breadcrumbId },
      mainEntity: { "@id": blogPostingId },
      inLanguage: schemaLanguage(site),
    },
    {
      "@type": "BlogPosting",
      "@id": blogPostingId,
      headline: cleanSchemaText(blog.title),
      ...(description ? { description } : {}),
      ...(image ? { image: [image] } : {}),
      ...(published ? { datePublished: published } : {}),
      ...(modified ? { dateModified: modified } : {}),
      author: { "@type": "Person", name: authorName },
      publisher: { "@id": organizationId },
      mainEntityOfPage: { "@id": webpageId },
      ...(cleanSchemaText(blog.category) ? { articleSection: cleanSchemaText(blog.category) } : {}),
      ...(tags.length ? { keywords: tags.join(", ") } : {}),
      inLanguage: schemaLanguage(site),
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Travel Blog", item: `${siteUrl}/blogs` },
        { "@type": "ListItem", position: 3, name: cleanSchemaText(blog.title), item: pageUrl },
      ],
    },
  ];

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Build structured data for a published dynamic tour-package page. */
export function buildPackageSchema(item = {}, canonicalUrl, options = {}) {
  const site = options.site;
  if (!site?.url || !cleanSchemaText(item.title)) return null;

  const siteUrl = site.url.replace(/\/$/, "");
  const pageUrl = canonicalUrl || absoluteUrl(`/tour-packages/${encodeURIComponent(item.slug || "")}`, siteUrl);
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${pageUrl}#webpage`;
  const tripId = `${pageUrl}#touristtrip`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const image = schemaImageUrl(item.cover_image, siteUrl, options.apiBase);
  const gallery = Array.isArray(item.gallery) ? item.gallery : [];
  const images = [image, ...gallery.map((entry) => schemaImageUrl(entry, siteUrl, options.apiBase))].filter(Boolean);
  const description = cleanSchemaText(item.short_description || item.description);
  const destination = cleanSchemaText(item.destination);
  const organization = schemaOrganization(site);
  const price = item.price === "" || item.price == null ? null : Number(item.price);
  const hasPrice = Number.isFinite(price) && price >= 0;

  const trip = {
    "@type": "TouristTrip",
    "@id": tripId,
    name: cleanSchemaText(item.title),
    url: pageUrl,
    ...(description ? { description } : {}),
    ...(images.length ? { image: [...new Set(images)] } : {}),
    provider: { "@id": organizationId },
    mainEntityOfPage: { "@id": webpageId },
    ...(destination ? {
      itinerary: (() => {
        const destinations = destination.split(/\s*(?:,|;|→|->)\s*/).map(cleanSchemaText).filter(Boolean);
        if (destinations.length <= 1) return { "@type": "Place", name: destination };
        return {
          "@type": "ItemList",
          itemListElement: destinations.map((name, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: { "@type": "Place", name },
          })),
        };
      })(),
    } : {}),
  };
  if (hasPrice) {
    trip.offers = {
      "@type": "Offer",
      url: pageUrl,
      price: price.toFixed(2),
      priceCurrency: "INR",
    };
  }

  const graph = [
    organization,
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: site.name,
      publisher: { "@id": organizationId },
      inLanguage: schemaLanguage(site),
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: pageUrl,
      name: cleanSchemaText(item.meta_title || item.title),
      ...(description ? { description } : {}),
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": breadcrumbId },
      mainEntity: { "@id": tripId },
      inLanguage: schemaLanguage(site),
    },
    trip,
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Tour packages", item: `${siteUrl}/tour-packages` },
        { "@type": "ListItem", position: 3, name: destination || cleanSchemaText(item.title), item: pageUrl },
      ],
    },
  ];

  return { "@context": "https://schema.org", "@graph": graph };
}

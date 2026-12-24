import Head from "next/head";
import { about, faq, person, services } from "../config/config";

// "From $2,500" -> 2500, "Free" -> 0. Prices live once, in config.
const amount = (price) =>
  /free/i.test(price) ? 0 : Number(price.replace(/[^0-9.]/g, ""));

const offerFor = (pkg, providerId) => {
  const value = amount(pkg.price);
  const monthly = /month/i.test(pkg.time);
  return {
    "@type": "Offer",
    name: pkg.name,
    description: `${pkg.summary} ${pkg.includes}`,
    priceCurrency: "USD",
    ...(value === 0
      ? { price: 0 }
      : {
          priceSpecification: {
            "@type": monthly
              ? "UnitPriceSpecification"
              : "PriceSpecification",
            minPrice: value,
            priceCurrency: "USD",
            ...(monthly && { unitText: "MONTH" }),
          },
        }),
    itemOffered: {
      "@type": "Service",
      name: pkg.name,
      description: pkg.includes,
      provider: { "@id": providerId },
      areaServed: "Worldwide",
    },
  };
};

const buildJsonLd = (seo, absolute, pageUrl, isHome) => {
  const personId = `${seo.url}/#person`;
  const siteId = `${seo.url}/#website`;

  const graph = [
    {
      "@type": "WebSite",
      "@id": siteId,
      url: seo.url,
      name: seo.site_name,
      description: seo.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: person.name,
      jobTitle: "Mobile App Developer",
      description: seo.description,
      image: absolute(seo.seo_img),
      url: seo.url,
      email: `mailto:${person.email}`,
      telephone: person.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressCountry: "PK",
      },
      sameAs: [person.github, person.linkedin],
      alumniOf: about.education.map((e) => ({
        "@type": "CollegeOrUniversity",
        name: e.school,
      })),
      knowsAbout: [
        "iOS app development",
        "Android app development",
        "Mobile apps for startups",
        "Taking AI-built apps to production",
        "App Store and Google Play releases",
        "Websites for small businesses",
        "Ecommerce stores",
        "Search engine optimization",
        ...about.skills.flatMap((g) => g.items),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: services.title,
        itemListElement: services.packages.map((pkg) =>
          offerFor(pkg, personId),
        ),
      },
    },
  ];

  if (isHome) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

export const Seo = ({
  seo,
  path = "/",
  title = seo.title,
  description = seo.description,
}) => {
  const absolute = (p) => `${seo.url}${p}`;
  const pageUrl = absolute(path === "/" ? "/" : path);
  const image = absolute(seo.og_img);
  const jsonLd = buildJsonLd(seo, absolute, pageUrl, path === "/");

  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} />
      <meta name="author" content={person.name} />
      {seo.keywords && (
        <meta name="keywords" content={seo.keywords.join(", ")} />
      )}
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="theme-color" content="#FFFFFF" />
      <link rel="canonical" href={pageUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <meta property="og:site_name" content={seo.site_name} />
      <meta property="og:locale" content={seo.locale} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={seo.og_img_alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absolute(seo.twitter_img)} />
      <meta name="twitter:image:alt" content={seo.og_img_alt} />
    </Head>
  );
};

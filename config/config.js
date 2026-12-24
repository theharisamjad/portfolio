import profile from "./profile.png";
import ecm_shot from "./ecm.jpg";
import pakpal_shot from "./pakpal.jpg";
import og_image from "./og_image.png";
import google_seo_image from "./seo_thumbnail_haris.png";

export const person = {
  name: "Haris Amjad",
  copyrightYear: new Date().getFullYear(),
  tagline: "Mobile apps and websites for founders and small businesses",
  email: "info@theharisamjad.com",
  phone: "+92 333 6610199",
  phoneHref: "tel:+923336610199",
  whatsapp: "https://wa.me/923336610199",
  resume:
    "https://docs.google.com/document/d/1vpr6HTMBLcIuFqF2PzaKUOWN_jIo-WIEJA7SM6fETQo/edit?usp=sharing",
  linkedin: "https://www.linkedin.com/in/theharisamjad/",
  github: "https://github.com/theharisamjad",
  photo: profile,
};

export const hero = {
  eyebrow: "Mobile app developer in Islamabad",
  lines: ["Apps and websites", "built to win", "you customers."],
  lead: "I'm Haris. I build iPhone and Android apps, websites and online stores for founders and small businesses, and I fix the ones that aren't working. You work directly with me, at a fixed price agreed before we start.",
  primary: "Get a free check of your app or site",
  secondary: "See prices",
};

/*
 * Results in plain words, for business owners. `main` is shown large, one app
 * and one website, each with a screenshot; `icon` is used for the rest. The full list is `products`.
 */
export const featured = {
  title: "Work that is live today",
  main: [
    {
      kind: "Mobile app",
      name: "ECM Central",
      where: "United States",
      result: "From an idea to both app stores.",
      text: "The app scans paper documents and sends them straight into a secure portal. I led the build, including fingerprint or face sign-in and payments.",
      image: ecm_shot,
      alt: "Three screens of the ECM Central app: sign-in, home and settings",
      link: {
        title: "See it on the App Store",
        href: "https://apps.apple.com/us/app/ecm-central/id6746174660",
      },
    },
    {
      kind: "Website",
      name: "Pakpal ChaiPatti",
      where: "Pakistan",
      result: "A complete ecommerce store.",
      text: "Product catalogue, cart, customer accounts and cash on delivery, plus a finder that suggests the right pack size. I built it.",
      image: pakpal_shot,
      alt: "The Pakpal ChaiPatti store, with its menu, cart and Shop now button",
      link: { title: "Visit the store", href: "https://pakpalchaipatti.com" },
    },
  ],
  others: [
    {
      name: "Outpost POS",
      where: "Restaurant in Islamabad",
      icon: "/icons/outpost.svg",
      result: "One app runs the whole restaurant.",
      text: "Orders, kitchen tickets, stock, staff and tax bills in one place, and it keeps working when the internet drops. I built it alone, and it is live at Chicon restaurant.",
    },
    {
      name: "Fasset",
      where: "Dubai",
      icon: "/icons/fasset.png",
      result: "20% better customer retention.",
      text: "That was after the app redesign, along with 15% more downloads. I was a senior engineer on the app.",
    },
    {
      name: "SAMU",
      where: "Nigeria",
      icon: "/icons/samu.svg",
      result: "No more crashes at startup.",
      text: "A delivery app for food, groceries and parcels. I removed the Android startup crashes and built live order tracking and payments.",
    },
  ],
};

export const workIntro = {
  title:
    "12+ apps shipped. Here is more of my work, from a Dubai trading app to a restaurant POS running in Islamabad.",
  hint: "Tap an icon to see what I did and what changed.",
};

/*
 * The featured products, in the order they appear on the phone and in the table.
 * `notification` is the best result: shown in the phone banner and the table.
 * To use a real app icon, add `icon: "/icons/<file>.png"`; otherwise a
 * letter tile in `color` is drawn.
 */
export const products = [
  {
    id: "ecm",
    name: "ECM Central",
    letter: "E",
    color: "#22325E",
    icon: "/icons/ecm.png",
    role: "Lead Software Engineer (Mobile Apps), freelance",
    where: "US, remote",
    when: "Mar to Oct 2025",
    description:
      "A document scanning app that sends paper documents straight into a secure ECM Central portal.",
    notification: "From idea to both app stores",
    results: [
      "Took it from idea to App Store and Google Play release",
      "Sign-in with biometrics or OTP, and payment with Stripe or Apple Pay",
      "English and Spanish, light and dark modes",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Stripe"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/us/app/ecm-central/id6746174660",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ecmcentral.ecmmobile",
      },
    ],
  },
  {
    id: "samu",
    name: "SAMU",
    letter: "S",
    color: "#04FB31",
    ink: "#000501",
    icon: "/icons/samu.svg",
    role: "Full Stack Developer (Mobile & Web)",
    where: "Nigeria, remote",
    when: "Dec 2025 to Oct 2026",
    description:
      "A delivery app in Abuja for food, groceries, pharmacy items and parcels from places nearby.",
    notification: "Removed startup crashes and built live order tracking and payments",
    results: [
      "Led a 4-phase upgrade from React Native 0.72 to 0.84, ending on the New Architecture",
      "Moved storage from AsyncStorage to MMKV for about 10x faster reads and writes",
      "Removed Android ANR crashes from startup",
      "Built live order tracking, Paystack payments and wallet checkout",
    ],
    stack: [
      "React Native",
      "Node.js",
      "Express",
      "MongoDB",
      "MMKV",
      "Sentry",
      "Crashlytics",
    ],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/app/id6502410038",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.samuapp",
      },
      { title: "Website", href: "https://samuapp.com" },
    ],
  },
  {
    id: "fasset",
    name: "Fasset",
    letter: "F",
    color: "#5CC98F",
    ink: "#17181C",
    icon: "/icons/fasset.png",
    role: "Senior React Native Engineer",
    where: "Dubai",
    when: "Mar to Nov 2024",
    description:
      "A trading app for digital assets and tokenized real-world assets.",
    notification: "Retention up 20% after the redesign",
    results: [
      "1,000+ transactions a day at 95% uptime",
      "Retention up 20% and downloads up 15% after the redesign",
      "Onboarding task completion up 30%",
      "App performance up 35%, with 50+ Jest tests",
    ],
    stack: ["React Native", "Redux", "Jest"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/us/app/fasset-buy-digital-assets/id1599893605",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.fasset.cashapp",
      },
    ],
  },
  {
    id: "outpost",
    name: "Outpost POS",
    letter: "O",
    color: "#EC3013",
    icon: "/icons/outpost.svg",
    role: "Sole engineer",
    where: "Islamabad",
    when: "Jul 2026 to now",
    description:
      "Restaurant management software: orders, kitchen, stock, staff and tax bills in one Android app.",
    notification: "Live at Chicon restaurant",
    results: [
      "Offline-first tablet POS that syncs on reconnect",
      "Receipts and kitchen tickets on thermal printers, with every bill sent to PRA or FBR",
      "Stock deducted by recipe on every sale, safe under concurrent orders",
      "Staff attendance synced from ZKTeco biometric terminals",
    ],
    stack: [
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Supabase",
      "React Native",
      "SQLite",
      "React",
      "Vite",
    ],
    // TODO: add the Google Play link once it's public.
    links: [{ title: "Website", href: "https://theoutpostcloud.com" }],
  },
  {
    id: "pakpal",
    name: "Pakpal",
    letter: "P",
    color: "#E1252B",
    icon: "/icons/pakpal.png",
    role: "Web developer",
    where: "Pakistan",
    when: "2026",
    description: "A complete ecommerce store, from product catalogue to checkout.",
    notification: "Ecommerce store live at pakpalchaipatti.com",
    results: [
      "Product catalogue with categories, sale prices and quick view",
      "Cart, customer accounts and cash on delivery",
      "A pack finder that suggests a size from how many cups you drink a day",
    ],
    stack: ["Next.js", "React", "NestJS", "Supabase"],
    links: [{ title: "Website", href: "https://pakpalchaipatti.com" }],
  },
  {
    id: "xenia",
    name: "Xenia",
    letter: "X",
    color: "#320471",
    ink: "#FFFFFF",
    icon: "/icons/xenia.png",
    role: "Senior Mobile Application Developer",
    where: "US, remote",
    when: "",
    description:
      "An operations app for deskless teams in hospitality, senior living and education: tasks, work orders, maintenance and team chat in one place.",
    notification: "Shipped offline mode for frontline teams",
    results: [
      "Delivered the production app across multiple workspaces, with role-based access",
      "Built offline mode so staff can keep working without a stable connection",
      "Improved performance with leaner state management and better memory handling",
      "Kept the codebase in TypeScript strict mode, with ESLint, Prettier and code review",
    ],
    stack: ["React Native", "TypeScript", "ESLint", "Prettier"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/app/id1605760701",
      },
      {
        title: "Website",
        href: "https://xenia.team",
      },
    ],
  },
  {
    id: "reshopi",
    name: "Reshopi",
    letter: "R",
    color: "#5B5CF0",
    icon: "/icons/reshopi.jpg",
    role: "React Native/React JS Engineer, freelance",
    where: "Chile, remote",
    when: "Apr 2025 to Mar 2026",
    description: "A marketplace app for buying and selling products in Chile.",
    notification: "Launched in Chile on both stores",
    results: [
      "Released on the App Store and Google Play in Chile",
      "Location-based product discovery with dynamic shipping costs",
      "Web app deployed on S3 and CloudFront",
    ],
    stack: ["React Native", "React", "AWS S3", "CloudFront"],
    // The store listings were taken down (both 404 as of Dec 2026).
    links: [],
  },
  {
    id: "graana",
    name: "Graana.com",
    letter: "G",
    color: "#EF5350",
    icon: "/icons/graana.png",
    role: "Mobile Application Developer (React Native)",
    where: "Islamabad",
    when: "Aug 2019 to Feb 2023",
    description:
      "Real estate apps for buying, renting and selling property in Pakistan.",
    notification: "3+ apps shipped to both stores",
    results: [
      "3+ apps shipped to both stores",
      "Data loading 30% faster after reworking the API layer",
      "A shared component library that cut development time by 40%",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Redux", "React Native Maps"],
    links: [
      {
        title: "App Store",
        href: "https://apps.apple.com/pk/app/graana-real-estate-portal/id1438849353",
      },
      {
        title: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.graanaapp",
      },
    ],
  },
  {
    id: "weather",
    name: "Weather World",
    letter: "W",
    color: "#F4C21B",
    ink: "#17181C",
    role: "Solo project",
    where: "Open source",
    when: "MIT License",
    description:
      "A weather app that searches any city and shows the forecast for the next three days.",
    notification: "Open source on GitHub",
    results: [
      "Open source on GitHub",
      "Runs live in the browser through Appetize",
    ],
    stack: ["React Native", "Expo", "Redux Toolkit", "React Native Paper"],
    links: [
      {
        title: "Try it in the browser",
        href: "https://appetize.io/app/b_54wt3owegydw4jszwrdx5up22i",
      },
      {
        title: "GitHub",
        href: "https://github.com/theharisamjad/WeatherWorld",
      },
    ],
  },
];

export const defaultProductId = "ecm";

// The "AI-built app to production" service, shown between Work and About.
export const rescue = {
  title: "I turn AI-built apps into apps that ship.",
  lead: "Built your app with Cursor, Lovable, Bolt, Replit or v0 and it won't hold up in production? I take vibe-coded React Native and React.js apps and make them stable, fast and ready for the App Store and Google Play.",
  before: {
    label: "Go from this",
    items: [
      "Crashes and red-screen TypeErrors",
      "8-second loads and janky screens",
      "// TODO: fix, scattered through the code",
      "Builds that fail store review",
    ],
  },
  after: {
    label: "To this",
    items: [
      "Crash reporting with Sentry and Crashlytics, and the crashes fixed",
      "Fast startup and smooth lists on iOS and Android",
      "Typed, tested code with a real backend and database",
      "Released and live on the App Store and Google Play",
    ],
  },
  tags: ["React Native", "React.js", "iOS & Android", "8+ years"],
  availability: "Open to remote and contract work",
};

/*
 * Real LinkedIn recommendations. Each quote is an excerpt in the person's
 * own words: shortened, never reworded. The client's quote is shown under the
 * featured work; the engineers' quotes have their own section.
 */
export const clientQuote = {
  name: "Teofilo Homsany",
  role: "Client",
  company: "Sky Outsource Inc.",
  quote:
    "Haris has the necessary knowledge to take a project from the ground up and guide your project to the next level.",
};

export const testimonials = {
  title: "Trusted by people I've worked with.",
  lead: "From engineers I've worked with, in their own words.",
  source: "LinkedIn recommendation",
  more: "See my recommendations on LinkedIn",
  items: [
    {
      name: "Usman Kazmi",
      role: "Sr. Engineer",
      company: "Fasset",
      quote:
        "Haris is a fantastic team player, always supportive and collaborative. He is an asset to any team and highly recommended for mobile development roles.",
    },
    {
      name: "Fahad Ali",
      role: "Principal Software Engineer",
      company: "Graana.com",
      quote:
        "He brings a wealth of experience to the table, consistently demonstrating a deep understanding of mobile app development.",
    },
    {
      name: "Fawad Shah",
      role: "Senior Frontend Engineer",
      company: "UWA",
      quote:
        "He possesses the rare ability to quickly grasp complex concepts and translate them into elegant, functional, and scalable solutions.",
    },
  ],
};

export const services = {
  title: "Ways to work with me",
  lead: "Starting prices, so you can tell quickly if we're a fit. Before any paid work I send a one-page scope with a fixed price, and nothing starts until you agree to it. Smaller jobs outside these packages are $25 to $30 an hour.",
  // Packages that share a `group` sit together under that heading.
  packages: [
    {
      id: "check",
      group: "Start here",
      name: "Free App or Website Check",
      summary:
        "Send me your link. I'll send back the 5 things I'd fix first to win you more users and customers.",
      includes:
        "In priority order, with no call needed. The list is yours to keep.",
      price: "Free",
      time: "48 hours",
      cta: "Send your link",
    },
    {
      id: "launch",
      group: "Mobile apps",
      name: "App Launch",
      summary: "For an idea that needs to become an app people can download.",
      includes:
        "iOS and Android app in React Native, backend, database and admin, with sign-in, payments and notifications if you need them.",
      price: "From $4,000",
      time: "6 to 10 weeks",
      cta: "Ask about this",
    },
    {
      id: "ship",
      group: "Mobile apps",
      name: "Ship-It Sprint",
      summary:
        "For an AI-built or half-finished app that isn't ready for real users.",
      includes:
        "Crash reporting and fixes, faster startup, a proper backend where it needs one, and the release on both stores.",
      price: "From $1,200",
      time: "2 to 4 weeks",
      cta: "Ask about this",
    },
    {
      id: "website",
      group: "Websites",
      name: "Business Website",
      summary:
        "For a business that needs a website, or a better one that brings in more enquiries.",
      includes:
        "Written around what your customers ask before they buy, fast on phones, with a clear way to book, order or get a quote. Set up for Google and AI assistants like ChatGPT.",
      price: "From $600",
      time: "2 to 3 weeks",
      cta: "Ask about this",
    },
    {
      id: "fix",
      group: "Apps and websites",
      name: "Quick Fix",
      summary: "For one thing that is costing you customers now, such as a login, a payment or a crash.",
      includes:
        "One problem fixed in your app or on your website, including App Store and Google Play rejections.",
      price: "From $149",
      time: "2 to 3 days, fixed price",
      cta: "Ask about this",
    },
    {
      id: "care",
      group: "Apps and websites",
      name: "Care Plan",
      summary:
        "For an app or site that's live and needs someone looking after it.",
      includes:
        "Upgrades, crash monitoring and fixes, store releases and small changes each month.",
      price: "From $300",
      time: "per month",
      cta: "Ask about this",
    },
  ],
  howItRuns:
    "How a project runs: we start with the free check or a short call, I send the scope and price, you get a build to try every week, and at the end the code and the accounts are in your name.",
};

export const faq = {
  title: "Questions",
  items: [
    {
      q: "Why hire you when AI can build my app or website?",
      a: "AI is great for a first version and gets you to a demo fast. Where it usually breaks is the last 20%: crashes on real devices, store rejections, payments and logins that fail with real users, security holes, and code nobody can safely change. I use AI too, which is why I can work faster and cheaper than an agency. What I add is years of shipping apps to the App Store and Google Play, so I know what will break before your users find it, and I'm accountable when something goes wrong.",
    },
    {
      q: "Do you build websites as well as apps?",
      a: "Yes. I build business websites and online stores, and the web side of an app, such as its admin panel. If you need both, you deal with one person.",
    },
    {
      q: "Do you work with clients outside Pakistan?",
      a: "Yes. I've worked with teams in the US, the UAE, Nigeria and Chile.",
    },
    {
      q: "Will I work with you directly?",
      a: "Yes. I do the work myself, so you talk to the person writing the code.",
    },
    {
      q: "My app was built with Lovable, Bolt, Cursor or v0. Can you work with it?",
      a: "Yes. I fix what you have rather than rewriting it. If something really needs rebuilding, I'll explain why first.",
    },
    {
      q: "Who owns the code?",
      a: "You do. The code, store accounts and hosting stay in your name.",
    },
    {
      q: "How do payments work?",
      a: "Projects are paid in milestones, starting with a deposit. Care Plans are paid monthly.",
    },
    {
      q: "Is the free check really free?",
      a: "Yes. You get the list whether or not we work together, and you can hand it to any developer.",
    },
  ],
};

export const about = {
  paragraphs: [
    "I'm Haris, a mobile app and website developer in Islamabad with more than 8 years of experience. I've worked with teams in the US, the UAE, Nigeria, Chile and Pakistan.",
    "When you hire me, I do the work myself, so you always talk to the person building it. The code and accounts stay in your name.",
  ],
  // Read by search engines only (see Seo.js); the résumé lists them for people.
  skills: [
    {
      group: "Mobile",
      items: [
        "React Native",
        "Expo",
        "TypeScript",
        "Redux",
        "Zustand",
        "MMKV",
        "Xamarin and .NET MAUI",
      ],
    },
    { group: "Web", items: ["React", "Next.js", "Vite", "HTML", "CSS"] },
    {
      group: "Backend",
      items: ["Node.js", "NestJS", "Express", "REST APIs", "Drizzle ORM"],
    },
    {
      group: "Data and cloud",
      items: [
        "PostgreSQL",
        "MongoDB",
        "SQLite",
        "Supabase",
        "Firebase",
        "AWS S3 and CloudFront",
      ],
    },
    { group: "Quality", items: ["Jest", "Sentry", "Crashlytics", "EAS"] },
  ],
  education: [
    { school: "UET Taxila", degree: "Bachelor's in Computer Engineering" },
    { school: "NUST", degree: "Master's in Software Engineering" },
  ],
};

export const contact = {
  title: "Want more from your app or website?",
  description:
    "Send me the link for a free check, or tell me about your idea. For a check, I'll reply within 48 hours with the 5 things I'd fix first.",
  whatsapp: "Message me on WhatsApp",
  form: {
    title: "Tap to write your message",
    // What the form asks for each package, by package name. `detail` picks a
    // field from `fields` below. Each `prefix` starts a line in the message.
    questions: {
      "Free App or Website Check": {
        label: "What should I look at first?",
        prefix: "Please look at",
        options: [
          "Crashes and bugs",
          "Speed on phones",
          "Getting more sign-ups",
          "Getting more sales",
          "Showing up on Google",
        ],
        detail: "link",
      },
      "Business Website": {
        label: "What should your website do?",
        prefix: "My website should",
        options: [
          "Bring in calls",
          "Take bookings",
          "Sell online",
          "Give quotes",
          "Show up on Google",
        ],
        detail: "currentSite",
      },
      "Quick Fix": {
        label: "What is going wrong?",
        prefix: "The problem",
        options: [
          "Login",
          "Payments",
          "Crashes",
          "Slow loading",
          "App store rejection",
          "Something else",
        ],
        // Picking this option opens a box to describe it.
        other: {
          option: "Something else",
          label: "What is the problem?",
          placeholder: "Tell me what happens and when",
          prefix: "Details",
        },
        detail: "link",
      },
      "App Launch": {
        label: "What will your app need?",
        prefix: "It needs",
        options: [
          "Sign-in",
          "Payments",
          "Bookings",
          "Notifications",
          "Not sure yet",
        ],
        detail: "idea",
      },
      "Ship-It Sprint": {
        label: "What is holding up your launch?",
        prefix: "Holding it up",
        options: [
          "Crashes and bugs",
          "Slow to open",
          "No backend yet",
          "Getting onto the stores",
          "Not sure",
        ],
        detail: "app",
      },
      "Care Plan": {
        label: "What do you want looked after?",
        prefix: "Please look after",
        options: ["Updates", "Crash fixes", "Store releases", "Small changes"],
        detail: "link",
      },
    },
    fields: {
      link: {
        label: "Your app or website link",
        placeholder: "App store link or yourbusiness.com",
        prefix: "My app or website",
      },
      currentSite: {
        label: "Your current website, if any",
        placeholder: "yourbusiness.com",
        prefix: "My current website",
      },
      idea: {
        label: "Your idea in one line",
        placeholder: "An app that...",
        prefix: "My idea",
      },
      app: {
        label: "What does your app do?",
        placeholder: "It helps people...",
        prefix: "My app",
      },
    },
    // The site is a static export with no server, so the form writes the
    // message and the visitor sends it from their own WhatsApp or email.
    note: "This opens WhatsApp or your email with the message written for you. Press send there.",
    viaWhatsapp: "Continue in WhatsApp",
    viaEmail: "Continue in email",
  },
};

// SEARCH ENGINE
export const SEO = {
  name: "Haris Amjad",
  title: "Mobile App & Website Developer | Haris Amjad",
  // Kept under ~155 characters so Google and chat previews show all of it.
  description:
    "I build and fix mobile apps, websites and online stores for founders and small businesses. Fixed prices, and you work directly with me.",
  // Shown by WhatsApp, LinkedIn and others above the title, and read aloud for the image.
  site_name: "Haris Amjad",
  og_img_alt:
    "Haris Amjad: Apps and websites built to win you customers.",
  locale: "en_US",
  keywords: [
    "mobile app developer",
    "app developer for startups",
    "app developer for founders",
    "freelance app developer",
    "React Native developer",
    "iOS and Android app developer",
    "MVP app development",
    "fix AI-built app",
    "Cursor Lovable Bolt app fix",
    "App Store rejection fix",
    "app crash fix",
    "app developer for small business",
    "website developer for small business",
    "website developer for startups",
    "small business website",
    "online store developer",
    "ecommerce website",
    "Next.js developer",
  ],
  og_img: og_image.src,
  seo_img: google_seo_image.src,
  twitter_img: og_image.src,
  url: "https://www.theharisamjad.com",
};

export const links = {
  title: "Haris Amjad",
  description: person.tagline,
  seoDescription:
    "Links for Haris Amjad, mobile app and website developer: website, LinkedIn, GitHub, résumé and email.",
  cards: [
    { title: "Website", link: "/" },
    { title: "Résumé", link: person.resume },
    { title: "LinkedIn", link: person.linkedin },
    { title: "GitHub", link: person.github },
    { title: "Email", link: `mailto:${person.email}` },
  ],
};

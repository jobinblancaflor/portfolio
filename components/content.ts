// All portfolio copy. Source: Jobin_Blancaflor_Portfolio.pdf

export const stats = [
  { value: "12+", label: "years in software & IT" },
  { value: "6+", label: "years building with Bubble.io" },
  { value: "11", label: "featured projects in this portfolio" },
  { value: "Certified", label: "Bubble.io Developer, 2024" },
];

export const capabilities = [
  {
    title: "Bubble.io & SaaS apps",
    text: "Scalable Bubble.io applications for marketplaces, booking platforms and CRMs, from MVPs built from Figma designs to production SaaS for international clients. Custom plugins when the platform runs out.",
    tags: ["Bubble.io", "Xano", "Airtable", "Supabase", "PostgreSQL"],
  },
  {
    title: "AI & LLM integration",
    text: "OpenAI and Claude features inside products: chatbots, AI assistants, RAG over business documents, prompt engineering, local models with Ollama, and computer vision with TensorFlow.",
    tags: ["OpenAI", "Claude", "RAG", "Ollama", "Manus AI", "Claude Code"],
  },
  {
    title: "Workflow automation",
    text: "Automations that remove manual work between tools: lead routing, scheduling, follow-ups and data sync. GoHighLevel at agency level, with funnels, webhooks, sub-accounts and the agency API.",
    tags: ["Make.com", "Zapier", "n8n", "GoHighLevel", "Webhooks"],
  },
  {
    title: "APIs, payments & custom code",
    text: "REST and GraphQL integrations, Stripe payments, Twilio, Google, Facebook and Dropbox APIs, SSO and MFA. Modern web apps in Next.js, React and TypeScript on Node.js.",
    tags: ["Next.js", "React", "TypeScript", "JavaScript", "Node.js", "Stripe", "Twilio", "PHP"],
  },
  {
    title: "Leadership & delivery",
    text: "Technical leadership, code review and mentoring; QA, debugging and security best practices; client-facing requirements, demos and Agile delivery. Comfortable owning a product end to end as the sole developer, or leading a team.",
    tags: ["Code review", "Mentoring", "QA & debugging", "Git / GitHub", "Vercel", "Railway"],
    wide: true,
  },
];

export const featuredProjects = [
  {
    name: "Quietlist",
    category: "Marketplace",
    image: "/projects/quietlist.jpg",
    description:
      "A rental property marketplace with image-heavy listings, renter inquiries and owner–renter communication. I built it as the sole developer, including custom image tooling to keep large listing galleries fast.",
    role: "Sole developer",
    stack: "Bubble, Postmark, custom image tooling",
    url: "https://quietlist.com.au/",
    domain: "quietlist.com.au",
  },
  {
    name: "Parian Labs",
    category: "AI product",
    image: "/projects/parianlabs.jpg",
    imagePosition: "object-[50%_15%]",
    description:
      "An AI-driven fitness product with real-time, camera-based motion tracking. TensorFlow pose tracking checks exercise form and flags dangerous movement while you train. Built solo, end to end.",
    role: "Solo builder",
    stack: "Bubble, TensorFlow, computer vision, Stripe",
    url: "https://parianlabs.com/",
    domain: "parianlabs.com",
  },
  {
    name: "Secure Signal",
    category: "Safety platform",
    image: "/projects/securesignal.jpg",
    description:
      "An emergency SOS platform that shares a rider's live location and alerts their contacts and a monitoring team. Role-based dashboards for riders, contacts and dispatchers, plus a native Android app.",
    stack: "Next.js, React, TypeScript, Tailwind, Node.js, Supabase, Firebase, Android (Kotlin), Leaflet Maps",
    url: "https://safe-drive-phi.vercel.app/",
    domain: "safe-drive-phi.vercel.app",
  },
  {
    name: "Pattaya Rent a Car",
    category: "Booking",
    image: "/projects/pattayarentacar.jpg",
    description:
      "A car rental site with date-range booking synced to a Google Sheets inventory, so the owner keeps managing fleet availability in a spreadsheet while customers book online, with SendGrid email confirmations.",
    stack: "Bubble, Google Sheets API, SendGrid",
    url: "https://pattayarentacar.com/",
    domain: "pattayarentacar.com",
  },
  {
    name: "Gig Coins",
    category: "Web app",
    image: "/projects/gigcoins.jpg",
    description:
      "A web app where performers manage song libraries and setlists, and fans send requests by QR code into a live queue with tip tracking, so musicians stay focused on playing.",
    stack: "Web app, QR codes, live request queue, Vercel",
    url: "https://gig-coin.vercel.app/",
    domain: "gig-coin.vercel.app",
  },
  {
    name: "Electrohm TV",
    category: "Streaming",
    image: "/projects/electrohmtv.jpg",
    description:
      "A streaming web app for watching live channels from around the world, with search and filters by category, country and language across thousands of channels.",
    stack: "Web app, Vercel",
    url: "https://electrohm-haus-tv.vercel.app/",
    domain: "electrohm-haus-tv.vercel.app",
  },
  {
    name: "PopSnap",
    category: "Events",
    image: "/projects/popsnap.jpg",
    description:
      "A shared disposable camera for weddings. Guests scan one QR code and shoot on their own phones, and every photo lands in one album that stays hidden until the reveal time the couple picks. Shots are saved on the phone first, so they upload even after bad venue Wi-Fi.",
    stack: "Next.js, Supabase, PWA",
    url: "https://popsnap-alpha.vercel.app/",
    domain: "popsnap-alpha.vercel.app",
  },
];

export const moreProjects = [
  {
    name: "FieldOps / Conserva",
    category: "CRM & automation",
    description:
      "A CRM for a field-services business connecting leads, scheduling and automations. Built while I was Fullstack Lead at Conserva, where I also led Bubble.io delivery, code review and the OpenAI/Claude features.",
    tags: ["Bubble", "Xano", "Make.com", "GoHighLevel", "Manus.ai", "CanvasTemplate"],
    url: "https://fieldops.conservanow.com/",
    domain: "fieldops.conservanow.com",
    note: "(client login)",
  },
  {
    name: "WellShareWay",
    category: "Health marketplace",
    description:
      "A clinic booking marketplace where patients find providers and book paid appointments. I continue to provide ongoing developer support.",
    tags: ["Bubble", "Acuity Scheduling", "Stripe"],
  },
  {
    name: "HeyJuno",
    category: "Security plugin",
    description:
      "A custom one-time-passcode (OTP) verification plugin for the Bubble app of an AI qualitative research platform, alongside MFA, SSO and API integration work.",
    tags: ["Bubble", "Custom plugin", "OTP / MFA", "SSO"],
    url: "https://www.heyjuno.co/",
    domain: "heyjuno.co",
  },
  {
    name: "Electrohm Queue",
    category: "Operations",
    description:
      "A self-contained queue-management system for businesses with customers waiting in line, storing its data locally so it runs without depending on the cloud.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "SQLite"],
  },
];

export const demos = [
  "https://www.loom.com/share/09926e7ec4c741c0aa82e27bbd0bf055",
  "https://www.loom.com/share/bc9cd348a0de4430a035740732959b69",
];

export const experience = [
  {
    period: "Jun 2025 – May 2026",
    role: "Fullstack Lead Developer",
    company: "Conserva",
    text: "Led projects and mentored developers; designed scalable Bubble.io apps and reviewed code; integrated OpenAI and Claude features; built automation with Make.com, Zapier and n8n.",
  },
  {
    period: "Jun 2024 – Jun 2025",
    role: "Freelance Developer",
    company: "Independent",
    text: "SaaS web apps in Bubble.io for international clients, with REST APIs, Stripe and AI assistants; owned requirements through delivery.",
  },
  {
    period: "Dec 2023 – May 2024",
    role: "Fullstack Developer",
    company: "Codev",
    text: "MVPs from Figma designs in Bubble.io with AI features and REST APIs; testing, debugging and client demos.",
  },
  {
    period: "Aug 2020 – Mar 2024",
    role: "Fullstack Developer",
    company: "MVP.dev",
    text: "Scalable Bubble.io applications, third-party API integrations, and AI solutions with OpenAI, LLMs, Make.com, Zapier and n8n.",
  },
  {
    period: "2013 – 2020",
    role: "Computer Engineer, Fullstack & Android Developer",
    company: "EaZy-Q SmartMatrix, ICTSI, Tiger Consulting and others",
    text: "Web applications, attendance, POS and inventory systems, an Android app, and IT infrastructure.",
  },
];

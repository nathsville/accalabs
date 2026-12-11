/** Editable public portfolio content. No credentials belong in this file. */
export const profile = {
  name: "Tri Putra Aditya",
  shortName: "Aditya",
  brand: "accalabs",
  brandStory: {
    heading: "Knowledge, put into practice.",
    text: "Acca means knowledge in Bugis. accalabs is where I put it into practice.",
  },
  role: "Fullstack Developer",
  email: "triputraaditya04@gmail.com",
  phone: "+6289685147478",
  displayPhone: "+62 896 8514 7478",
  place: "Parepare, South Sulawesi, Indonesia",
  education: "Information Systems student at Institut Teknologi Bachruddin Jusuf Habibie",
  availability: "Open to freelance, internships, full-time roles, and collaborations.",
  socials: [
    { name: "GitHub", url: "https://github.com/nathsville" },
    { name: "Instagram", url: "https://www.instagram.com/jokita.parepare/" },
    { name: "WhatsApp", url: "https://wa.me/6289685147478" },
    { name: "TikTok", url: "https://www.tiktok.com/@v_ruthless" },
  ],
  // This is a working toolkit, not a claim of certifications or years of expertise.
  tools: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS", "PHP", "Laravel", "Git", "GSAP", "Three.js", "Vite", "Vercel", "Responsive UI"],
};

const project = (slug, title, url, tools, intro, options = {}) => ({
  slug, title, url, tools, intro,
  year: "Live", // Completion dates were not supplied; do not fabricate them.
  image: `/projects/${slug}.jpg`,
  hero: `/projects/${slug}.jpg`,
  gallery: [],
  services: ["Web development"],
  story: [
    { title: "The project", text: intro },
    { title: "Public preview", text: "The image shown here is a capture of the publicly accessible website. Explore the live link to see the current version." },
    { title: "My involvement", text: "Development by Tri Putra Aditya. This preview covers the publicly accessible website, not confidential records or internal operations." },
  ],
  ...options,
});

export const projects = [
  project("superbie", "SuperBie", "https://superbie.site/", ["Civic tech", "Public services"],
    "A public-facing city services portal for Parepare, bringing service links, Lapor Pak Wali, local information, and everyday updates into one place.", { featured: true }),
  project("lapor-pak-wali", "Lapor Pak Wali", "https://lapor-pak-wali.vercel.app/", ["Civic tech", "Web interface"],
    "A SuperBie / Lapor Pak Wali web interface focused on access to Parepare city services and citizen reporting. This portfolio links to its public deployment without submitting reports.", { featured: true }),
  project("whistleblowing-system", "Whistleblowing System", "https://wbs.pareparekota.go.id/", ["Reporting portal", "Public services"],
    "The public entry point to the Parepare Inspectorate whistleblowing system. The preview is limited to its public information page; no reporting records or private submissions are accessed.", { featured: true }),
  project("data-penduduk", "Data Penduduk Parepare", "https://datapenduduk.pareparekota.go.id/", ["Information system", "Sign-in interface"],
    "A sign-in entry point for Parepare's population information system. Only the public login page is shown. Resident records, administrative access, and protected workflows are not part of this portfolio preview.", { featured: true }),
  project("reital-coffee-territory", "Reital Coffee Territory", "https://reital-teritorry.vercel.app/", ["Next.js", "Hospitality website"],
    "A coffee shop and restaurant website for Reital Coffee Territory in Parepare, presenting its daily ritual, featured menu, atmosphere, and location.", { featured: true }),
  project("servis-ac", "ServisAC", "https://service-ac-frontend.vercel.app/", ["Service website", "Booking interface"],
    "A service-booking frontend for AC maintenance and cleaning, with service discovery, a booking journey, and business information. Backend operations and payment processing are not asserted here.", { featured: true }),
  project("ruthless-matcha", "RUTHLESS Matcha", "https://rea4-olive.vercel.app/", ["JavaScript", "WebGL", "Interactive concept"],
    "An interactive matcha-shop concept with fluid mixing, a preparation ritual, and a fictional receipt. A reference-led frontend adaptation, not a live commerce backend.", {
      repository: "https://github.com/nathsville/rea4",
      story: [
        { title: "The concept", text: "A fictional matcha shop built around mixing a drink, exploring ingredients, and printing a playful receipt." },
        { title: "Implementation", text: "The public repository documents a reference-led adaptation of the PHIN PHIN frontend, with a RUTHLESS identity, matcha colors, authored illustrations, and a custom 3D whisk." },
        { title: "Boundaries", text: "Concept project. No actual checkout, store operations, or product sales are claimed. Reference design and third-party assets retain their original rights." },
      ],
    }),
  project("ruthless-obsidian-lab", "RUTHLESS Obsidian Lab", "https://ruthless-obsidian-lab.vercel.app/", ["Next.js", "Product-lab concept"],
    "A product-lab website with motion-led storytelling around apps and AI tools. Shown as a website project, not evidence of the product, company, partnership, or testimonial claims inside its concept content."),
  project("ruthless-memory", "RUTHLESS Memory", "https://ruthless-memory.vercel.app/", ["React", "TypeScript", "Three.js", "GSAP"],
    "A fictional CD/DVD brand experience with reflective WebGL discs, scroll-driven typography, and a draggable physics footer. A reference-led frontend concept, not a connected shop.", {
      repository: "https://github.com/nathsville/ruthless-memory",
      gallery: ["/projects/ruthless-memory-detail.jpg"],
      story: [
        { title: "The concept", text: "A disc becomes a place to keep a memory. Visitors explore editions, preview artwork, and interact with a playful footer." },
        { title: "Implementation", text: "React, TypeScript, Vite, React Router, GSAP, Lenis, Three.js, and Matter.js, as documented in the public repository." },
        { title: "Boundaries", text: "A reference-led reinterpretation of SweetTape for a fictional brand. No checkout or production business backend. Third-party design and image rights remain with their owners." },
      ],
    }),
  project("ruthless-dashboard", "RUTHLESS Dashboard", "https://ruthless-dashboard-eight.vercel.app/", ["React", "TypeScript", "Recharts", "Vite"],
    "An editable dashboard frontend with analytics, tables, and app-style workflows. A reference-led reconstruction of the Shadcn Dashboard demo, using local demonstration data rather than a production backend.", {
      repository: "https://github.com/nathsville/ruthless-dashboard",
      gallery: ["/projects/ruthless-dashboard-detail.jpg"],
      story: [
        { title: "The interface", text: "A dashboard exploration covering analytics, charts, tables, commerce screens, and common application workflows." },
        { title: "Implementation", text: "React, TypeScript, Vite, React Router, Recharts, and Lucide, with local state and demonstration interactions documented in the repository." },
        { title: "Boundaries", text: "Frontend reconstruction of the public Shadcn Dashboard demo. Authentication, payments, email, AI generation, and live backend integrations are not production services." },
      ],
    }),
];

export const process = [
  { title: "Discover", text: "Tell me what you need, who it is for, and what success should look like.", duration: "Start here" },
  { title: "Plan", text: "I turn the brief into a clear scope, page structure, and an agreed quote.", duration: "Scope first" },
  { title: "Design", text: "We align on the visual direction and key screens before building further.", duration: "Review together" },
  { title: "Build", text: "I develop the interface and agreed functionality, with progress you can review.", duration: "Iterate" },
  { title: "Launch", text: "We check responsive behavior, deploy, and walk through the handover.", duration: "Go live" },
];

export const services = ["Project planning", "Responsive design", "Development", "Contact setup", "Basic SEO", "Deployment", "Custom workflows", "API integration", "Database setup"];
export const plans = [
  { name: "Landing page", level: 1, text: "A focused single-page presence for a personal brand, small business, or campaign.", timeline: "About 1–2 weeks", scope: ["1 page", "Up to 5 sections", "1 revision round"], includes: services.slice(0, 6), price: [350000, 650000] },
  { name: "Business website", level: 2, text: "A connected set of pages that explains your business and makes getting in touch easy.", timeline: "About 2–4 weeks", scope: ["Up to 5 pages", "Responsive layouts", "2 revision rounds"], includes: services.slice(0, 6), price: [750000, 1400000] },
  { name: "Web application", level: 3, text: "A scoped application or dashboard, with features and integrations agreed before development.", timeline: "By project scope", scope: ["One agreed core workflow", "Feature-based quotation", "2 revision rounds"], includes: services, price: [1500000, null] },
];

export const values = [
  { title: "Make it useful.", text: "A good website should help someone do something, not just give them something to scroll past." },
  { title: "Keep it clear.", text: "Clear pages, honest scope, and straightforward communication from the first message." },
  { title: "Care about details.", text: "Readable type, responsive behavior, and interaction feedback are part of the work, not extras." },
  { title: "Learn by building.", text: "I am an Information Systems student. Building and reviewing real projects is how I keep learning." },
  { title: "Be honest about the work.", text: "Concepts are labelled as concepts. Private systems stay private. No invented clients or results." },
];

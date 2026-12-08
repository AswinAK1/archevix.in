import type { IconName } from "@/components/icon";
import type { Lang } from "@/lib/i18n";

const en = {
  nav: {
    home: "Home",
    services: "Services",
    solutions: "Solutions",
    about: "About",
    contact: "Contact",
    cta: "Get a Free Consultation",
  },
  hero: {
    eyebrow: "KERALA'S TECHNOLOGY PARTNER · CRAFTED IN CODE",
    title: "Technology that works as hard as you do.",
    body: "We design and build fast websites, e-commerce stores, WhatsApp automation, and custom business software—tailored for growing businesses across Kerala.",
    primary: "Find the right solution for me",
    secondary: "Explore our services",
    trust: ["Fixed-price proposals", "14-day launches", "Direct Kozhikode support"],
    stats: [
      { value: "45+", label: "Businesses served" },
      { value: "14 days", label: "Average launch" },
      { value: "98%", label: "Delivered on time" },
    ],
  },
  capabilities: {
    eyebrow: "BUILT FOR GROWING TEAMS",
    title: "Everything your business needs online",
    badge: "45+ CLIENTS",
    cards: [
      {
        icon: "globe" as IconName,
        tag: "14-DAY LAUNCH",
        title: "Websites & Stores",
        body: "Fast, mobile-ready sites with UPI checkout and local SEO.",
      },
      {
        icon: "bolt" as IconName,
        tag: "WHATSAPP + GST",
        title: "Smart Automation",
        body: "Auto-send order alerts, invoices, and booking reminders.",
      },
      {
        icon: "board" as IconName,
        tag: "TAILORED ERP",
        title: "Custom Software",
        body: "Manage stock, staff attendance, and accounts in one place.",
      },
      {
        icon: "phone" as IconName,
        tag: "ANDROID & IOS",
        title: "Mobile Apps",
        body: "Simple apps for customer bookings, loyalty, and field staff.",
      },
    ],
  },
  home: {
    servicesEyebrow: "WHAT WE BUILD",
    servicesTitle: "Practical systems, built to last.",
    servicesBody: "Start with the one system that saves you the most time. Add the rest when you are ready.",
    servicesCta: "View all services",
    aboutEyebrow: "WHY ARCHEVIX",
    aboutTitle: "A local team that answers the phone.",
    aboutBody:
      "We are a small, senior team in Kozhikode. You talk directly to the people writing the code—no account managers, no offshore handoffs, no surprise invoices.",
    aboutCta: "More about us",
    ctaTitle: "Let's build the version of your business that runs itself.",
    ctaBody:
      "Tell us where the time goes. We will come back with a clear, fixed-price plan—usually within one business day.",
    ctaButton: "Book a free consultation",
  },
  services: {
    eyebrow: "WHAT WE BUILD",
    title: "Practical digital systems built to last.",
    learnMore: "Learn more",
    cards: [
      {
        icon: "globe" as IconName,
        title: "Business Website",
        body: "Fast, credible websites designed to turn local visitors into enquiries.",
      },
      {
        icon: "bag" as IconName,
        title: "E-commerce Store",
        body: "Sell online with UPI payments, shipping tracking, and simple catalogue control.",
      },
      {
        icon: "bolt" as IconName,
        title: "Business Automation",
        body: "Automate WhatsApp updates, GST billing, and repetitive daily workflows.",
      },
      {
        icon: "board" as IconName,
        title: "Custom Software / ERP / CRM",
        body: "Tailored systems to manage stock, staff attendance, accounts, and customers.",
      },
      {
        icon: "phone" as IconName,
        title: "Mobile App",
        body: "Clean Android and iOS apps for customer bookings, loyalty, and field teams.",
      },
      {
        icon: "trendUp" as IconName,
        title: "Website Redesign & SEO",
        body: "Modernise outdated websites for higher Google visibility and mobile speed.",
      },
    ],
  },
  servicesPage: {
    eyebrow: "SERVICES",
    title: "Systems that earn their keep.",
    body: "Six ways we help Kerala businesses sell more, waste less time and look serious online. Every engagement starts with a written scope and a fixed price.",
    detailEyebrow: "WHAT YOU GET",
    detailTitle: "Every service, in detail.",
    detailBody: "Pick the closest fit—or take the two-minute finder and we will narrow it down for you.",
    included: "What's included",
    startLink: "Discuss this service",
    modelsEyebrow: "ENGAGEMENT MODELS",
    modelsTitle: "Three ways to work with us.",
    modelsBody: "Same standard of engineering, different sizes of project.",
    models: [
      {
        name: "Launch",
        summary: "A website or store, live in two weeks.",
        points: [
          "Design and build in one fixed price",
          "UPI, WhatsApp and Google Maps wired in",
          "30 days of post-launch fixes included",
        ],
      },
      {
        name: "Automate",
        summary: "Remove the repetitive work first.",
        points: [
          "WhatsApp order and booking flows",
          "GST invoices and payment links",
          "Staff dashboard with live enquiries",
        ],
      },
      {
        name: "Build & scale",
        summary: "Custom software and mobile apps.",
        points: [
          "Milestone-based billing",
          "Stock, billing, staff and reports",
          "Ongoing support on a monthly plan",
        ],
      },
    ],
    ctaTitle: "Not sure which service fits?",
    ctaBody: "The finder asks six questions and recommends one path—no obligation.",
    ctaButton: "Take the 2-minute quiz",
  },
  solutionsPage: {
    eyebrow: "SOLUTIONS",
    title: "Start from your business, not the technology.",
    body: "Every trade in Kerala runs a little differently. Here is where businesses like yours usually start—and what that looks like in practice.",
    industriesEyebrow: "BY BUSINESS TYPE",
    industriesTitle: "Where businesses like yours start.",
    industries: [
      {
        icon: "bag" as IconName,
        title: "Retail & shops",
        body: "A storefront that takes UPI orders, tracks stock and sends a WhatsApp update the moment an order is ready.",
      },
      {
        icon: "verified" as IconName,
        title: "Clinics, salons & services",
        body: "Online booking, automatic reminders and one clear dashboard, so the front desk stops juggling phone calls.",
      },
      {
        icon: "note" as IconName,
        title: "Restaurants & hospitality",
        body: "A menu site with table or delivery orders, plus WhatsApp confirmations that cut down no-shows.",
      },
      {
        icon: "box" as IconName,
        title: "Manufacturers & wholesalers",
        body: "Stock across godowns, GST billing and dealer accounts in one system your accountant can read.",
      },
      {
        icon: "bolt" as IconName,
        title: "Startups & new ventures",
        body: "A credible launch site, a lean customer portal, and a mobile app when the demand actually shows up.",
      },
    ],
    stepsEyebrow: "HOW THE FINDER WORKS",
    stepsTitle: "Six questions. One clear recommendation.",
    steps: [
      {
        title: "Tell us the trade",
        body: "Shop, clinic, restaurant, manufacturer or startup—the questions adapt to how you already work.",
      },
      {
        title: "Pick your goals",
        body: "More customers, online sales, less manual work or a system for records. We weigh every answer.",
      },
      {
        title: "Get your match",
        body: "You see a primary recommendation with a match score, plus two alternatives worth considering.",
      },
    ],
    compareEyebrow: "QUICK GUIDE",
    compareTitle: "If this sounds like you…",
    compare: [
      { need: "Nobody finds you on Google", solution: "Business website + local SEO" },
      { need: "You want to sell online", solution: "E-commerce store with UPI" },
      { need: "WhatsApp orders eat up your day", solution: "Business automation suite" },
      { need: "Stock and accounts live in notebooks", solution: "Custom ERP / software" },
      { need: "Customers keep asking for an app", solution: "Android & iOS mobile app" },
    ],
    ctaTitle: "Get a recommendation in two minutes.",
    ctaBody:
      "Bilingual, voice-enabled and private—your answers stay in your browser until you choose to contact us.",
    ctaButton: "Start the quiz",
  },
  quizBanner: {
    eyebrow: "ENGLISH & MALAYALAM · VOICE SUPPORT",
    title: "Not sure where to start? Find your exact solution in 2 minutes.",
    body: "Answer 6 simple questions about your business—in English or Malayalam, with voice reading—and get a clear, tailored recommendation.",
    cta: "Start the 2-minute quiz",
  },
  process: {
    eyebrow: "OUR PROCESS",
    title: "How we work",
    steps: [
      {
        title: "Discover",
        body: "We listen to how your business operates today and identify where technology saves time.",
      },
      {
        title: "Design",
        body: "We map out clean screens and simple workflows your team can use without training.",
      },
      {
        title: "Build",
        body: "We engineer reliable, fast software with transparent weekly progress updates.",
      },
      {
        title: "Support",
        body: "We stay beside you after launch with responsive local support and improvements.",
      },
    ],
  },
  about: {
    eyebrow: "WHY ARCHEVIX",
    title: "Built for Kerala businesses, crafted with care.",
    features: [
      {
        icon: "translate" as IconName,
        title: "Bilingual & Local",
        body: "We speak your language and understand Kerala's retail, clinic, and service workflows.",
      },
      {
        icon: "verified" as IconName,
        title: "Clear, Fixed Pricing",
        body: "Honest proposals with zero hidden retainers or unnecessary technical complexity.",
      },
      {
        icon: "speed" as IconName,
        title: "Reliable Performance",
        body: "Engineered for speed on every mobile network across towns and cities.",
      },
      {
        icon: "headset" as IconName,
        title: "Direct WhatsApp Support",
        body: "Reach our engineers directly whenever your team needs help or updates.",
      },
    ],
    stats: [
      { value: "45+", label: "Kerala businesses served" },
      { value: "98%", label: "On-time project delivery" },
      { value: "14 Days", label: "Average website launch" },
      { value: "100%", label: "Custom-coded quality" },
    ],
  },
  aboutPage: {
    eyebrow: "ABOUT ARCHEVIX",
    title: "Built for Kerala businesses, crafted with care.",
    body: "We are a compact team of designers and engineers in Kozhikode who would rather ship one honest system than sell a ten-slide deck.",
    storyEyebrow: "OUR STORY",
    storyTitle: "Why we started.",
    story: [
      "Archevix began with a simple frustration: good local businesses were losing customers to competitors with worse products but better websites. The agencies they tried either disappeared after the invoice or buried them in jargon.",
      "So we built the opposite. A small team, senior engineers, plain English and മലയാളം, fixed prices, and systems your staff can actually run. Today we look after websites, stores, automations and software for more than 45 businesses across Kerala.",
    ],
    valuesEyebrow: "OUR VALUES",
    valuesTitle: "Four things we don't compromise on.",
    promisesEyebrow: "THE DETAILS",
    promisesTitle: "What working with us looks like.",
    promises: [
      {
        title: "You talk to the builders",
        body: "No account-manager relay. The people scoping your project are the ones shipping it.",
      },
      {
        title: "Fixed scope, fixed price",
        body: "You approve a written scope before we start. Anything extra is quoted before it is built.",
      },
      {
        title: "Weekly demos",
        body: "You see working software every week, not a status email. Changes stay cheap and early.",
      },
      {
        title: "Support that answers",
        body: "A direct WhatsApp line to the team and a 30-day fix window after every launch.",
      },
    ],
    ctaTitle: "Want to meet the team?",
    ctaBody: "We are in Peruvayal, Kozhikode and happy to talk over coffee, a call or WhatsApp—whichever is easiest.",
    ctaButton: "Get in touch",
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    title: "Let's discuss your project.",
    body: "Tell us what you need. We reply within one business day in English or Malayalam.",
    officeLabel: "Office",
    office: "Peruvayal, Kozhikode, Kerala, India",
    emailLabel: "Email",
    email: "business.archevix@gmail.com",
    whatsappLabel: "WhatsApp",
    whatsapp: "+91 94962 40561",
    instagramLabel: "Instagram",
    instagram: "@archevix.in",
    name: "Name",
    namePlaceholder: "Your full name",
    phone: "Phone / WhatsApp",
    phonePlaceholder: "+91 94962 40561",
    emailField: "Email",
    emailPlaceholder: "you@yourbusiness.in",
    message: "Message",
    messagePlaceholder: "Tell us briefly about your business and what you would like to build...",
    submit: "Request a Free Consultation",
    sending: "Sending…",
    sent: "Thanks — your enquiry is with us. We'll reply within one business day.",
    error: "Couldn't send right now. Please try again, or WhatsApp us on +91 94962 40561.",
    sentTitle: "Enquiry sent",
    errorTitle: "Couldn't send",
    dismiss: "Dismiss notification",
    note: "Your details are saved securely and used only to reply to this enquiry. We respond within one business day.",
  },
  contactPage: {
    eyebrow: "CONTACT",
    title: "Tell us what you're building.",
    body: "A short message is enough. We will reply with the right questions, a rough timeline and a fixed price—usually within one business day.",
    promiseLabel: "OUR PROMISE",
    promiseTitle: "What happens after you write to us.",
    promiseBody:
      "You get a real reply from an engineer, not an automated sequence. If we are not the right fit, we will say so and point you somewhere better.",
    faqEyebrow: "BEFORE YOU ASK",
    faqTitle: "Common questions",
    faq: [
      {
        q: "How long does a website take?",
        a: "Most business websites go live in 10–14 days. Stores and automations usually take 2–3 weeks.",
      },
      {
        q: "Do you work with businesses outside Kerala?",
        a: "Yes. We work remotely across India and the Gulf, and meet in person around Kozhikode when it helps.",
      },
      {
        q: "What does a project cost?",
        a: "Websites typically start around ₹35,000 and custom systems are quoted per scope. You get a written fixed price before we begin.",
      },
      {
        q: "Who owns the code and accounts?",
        a: "You do. Domains, hosting, payment accounts and source code are handed over in your name.",
      },
    ],
  },
  footer: {
    tagline: "CRAFTED IN CODE",
    description:
      "A small, senior team in Kozhikode building fast websites, online stores, automation and custom software for growing businesses.",
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Talk to us",
    serviceLinks: [
      { label: "Business websites", href: "/services" },
      { label: "E-commerce stores", href: "/services" },
      { label: "WhatsApp automation", href: "/services" },
      { label: "Custom software & ERP", href: "/services" },
      { label: "Mobile apps", href: "/services" },
    ],
    hours: "Mon–Sat · 9:30am – 6:30pm IST",
    backToTop: "Back to top",
    links: ["Home", "Services", "Solutions", "About", "Contact"],
    rights: "© 2026 Archevix. All rights reserved.",
    location: "Peruvayal, Kozhikode, Kerala, India",
  },
  language: { label: "Language", en: "EN", ml: "മലയാളം" },
};

const ml: typeof en = {
  nav: {
    home: "ഹോം",
    services: "സേവനങ്ങൾ",
    solutions: "പരിഹാരങ്ങൾ",
    about: "ഞങ്ങളെക്കുറിച്ച്",
    contact: "ബന്ധപ്പെടുക",
    cta: "സൗജന്യ കൺസൾട്ടേഷൻ നേടുക",
  },
  hero: {
    eyebrow: "കേരളത്തിന്റെ ടെക്നോളജി പങ്കാളി · CRAFTED IN CODE",
    title: "നിങ്ങൾ ജോലി ചെയ്യുന്നത്ര കഠിനമായി പ്രവർത്തിക്കുന്ന ടെക്നോളജി.",
    body: "വേഗതയേറിയ വെബ്സൈറ്റുകൾ, ഇ-കൊമേഴ്സ് സ്റ്റോറുകൾ, വാട്സ്ആപ്പ് ഓട്ടോമേഷൻ, ഇഷ്ടാനുസൃത ബിസിനസ് സോഫ്റ്റ്വെയർ—കേരളത്തിലെ വളരുന്ന സംരംഭങ്ങൾക്കായി ഞങ്ങൾ നിർമ്മിക്കുന്നു.",
    primary: "എനിക്ക് അനുയോജ്യമായ പരിഹാരം കണ്ടെത്തുക",
    secondary: "സേവനങ്ങൾ കാണുക",
    trust: ["വ്യക്തമായ വിലയിൽ പ്രൊപ്പോസൽ", "14 ദിവസത്തിൽ ലോഞ്ച്", "കോഴിക്കോട്ട് നേരിട്ടുള്ള പിന്തുണ"],
    stats: [
      { value: "45+", label: "ബിസിനസുകൾ" },
      { value: "14 ദിവസം", label: "ശരാശരി ലോഞ്ച്" },
      { value: "98%", label: "കൃത്യസമയത്ത് കൈമാറ്റം" },
    ],
  },
  capabilities: {
    eyebrow: "വളരുന്ന ടീമുകൾക്കായി നിർമ്മിച്ചത്",
    title: "നിങ്ങളുടെ ബിസിനസിന് ഓൺലൈനിൽ വേണ്ടതെല്ലാം",
    badge: "45+ ക്ലയന്റുകൾ",
    cards: [
      {
        icon: "globe" as IconName,
        tag: "14 ദിവസത്തിൽ ലോഞ്ച്",
        title: "വെബ്സൈറ്റുകളും സ്റ്റോറുകളും",
        body: "UPI പേയ്മെന്റും ലോക്കൽ SEO-യും ഉള്ള വേഗതയേറിയ മൊബൈൽ-റെഡി സൈറ്റുകൾ.",
      },
      {
        icon: "bolt" as IconName,
        tag: "വാട്സ്ആപ്പ് + GST",
        title: "സ്മാർട്ട് ഓട്ടോമേഷൻ",
        body: "ഓർഡർ അലർട്ടുകൾ, ഇൻവോയ്സുകൾ, ബുക്കിംഗ് ഓർമ്മപ്പെടുത്തലുകൾ സ്വയം അയയ്ക്കുക.",
      },
      {
        icon: "board" as IconName,
        tag: "ഇഷ്ടാനുസൃത ERP",
        title: "കസ്റ്റം സോഫ്റ്റ്വെയർ",
        body: "സ്റ്റോക്ക്, സ്റ്റാഫ് ഹാജർ, കണക്കുകൾ എന്നിവ ഒരിടത്ത് കൈകാര്യം ചെയ്യുക.",
      },
      {
        icon: "phone" as IconName,
        tag: "ആൻഡ്രോയിഡ് & iOS",
        title: "മൊബൈൽ ആപ്പുകൾ",
        body: "കസ്റ്റമർ ബുക്കിംഗിനും ലോയൽറ്റിക്കും ഫീൽഡ് സ്റ്റാഫിനുമുള്ള ലളിതമായ ആപ്പുകൾ.",
      },
    ],
  },
  home: {
    servicesEyebrow: "ഞങ്ങൾ നിർമ്മിക്കുന്നത്",
    servicesTitle: "നിലനിൽക്കുന്ന, പ്രായോഗിക സിസ്റ്റങ്ങൾ.",
    servicesBody: "സമയം ഏറ്റവും ലാഭിക്കുന്ന ഒരു സിസ്റ്റത്തിൽ തുടങ്ങുക. തയ്യാറാകുമ്പോൾ ബാക്കിയുള്ളവ ചേർക്കാം.",
    servicesCta: "എല്ലാ സേവനങ്ങളും കാണുക",
    aboutEyebrow: "എന്തുകൊണ്ട് ആർക്കിവെക്സ്",
    aboutTitle: "ഫോൺ എടുക്കുന്ന ഒരു പ്രാദേശിക ടീം.",
    aboutBody:
      "കോഴിക്കോട്ടെ ചെറിയ, അനുഭവസമ്പന്നരായ ടീം ഞങ്ങളാണ്. കോഡ് എഴുതുന്നവരുമായി നേരിട്ട് സംസാരിക്കാം—ഏജന്റുമാരില്ല, ഓഫ്ഷോർ ഹാൻഡ്ഓവറുകളില്ല, മറഞ്ഞ ബില്ലുകളുമില്ല.",
    aboutCta: "ഞങ്ങളെക്കുറിച്ച് കൂടുതൽ",
    ctaTitle: "സ്വയം പ്രവർത്തിക്കുന്ന നിങ്ങളുടെ ബിസിനസ് പതിപ്പ് നിർമ്മിക്കാം.",
    ctaBody:
      "നിങ്ങളുടെ സമയം എവിടെ പോകുന്നു എന്ന് പറയുക. സാധാരണ ഒരു പ്രവൃത്തിദിവസത്തിനുള്ളിൽ വ്യക്തമായ, നിശ്ചിത വിലയുള്ള പ്ലാൻ നൽകും.",
    ctaButton: "സൗജന്യ കൺസൾട്ടേഷൻ",
  },
  services: {
    eyebrow: "ഞങ്ങൾ നിർമ്മിക്കുന്നത്",
    title: "നിലനിൽക്കുന്ന, പ്രായോഗിക ഡിജിറ്റൽ സിസ്റ്റങ്ങൾ.",
    learnMore: "കൂടുതലറിയുക",
    cards: [
      {
        icon: "globe" as IconName,
        title: "ബിസിനസ് വെബ്സൈറ്റ്",
        body: "പ്രാദേശിക സന്ദർശകരെ അന്വേഷണങ്ങളാക്കി മാറ്റാൻ രൂപകൽപ്പന ചെയ്ത വേഗതയേറിയ, വിശ്വസനീയ വെബ്സൈറ്റുകൾ.",
      },
      {
        icon: "bag" as IconName,
        title: "ഇ-കൊമേഴ്സ് സ്റ്റോർ",
        body: "UPI പേയ്മെന്റ്, ഷിപ്പിംഗ് ട്രാക്കിംഗ്, ലളിതമായ കാറ്റലോഗ് നിയന്ത്രണത്തോടെ ഓൺലൈനിൽ വിൽക്കുക.",
      },
      {
        icon: "bolt" as IconName,
        title: "ബിസിനസ് ഓട്ടോമേഷൻ",
        body: "വാട്സ്ആപ്പ് അപ്ഡേറ്റുകൾ, GST ബില്ലിംഗ്, ആവർത്തിച്ചുള്ള ദൈനംദിന ജോലികൾ സ്വയമേവ ചെയ്യിക്കുക.",
      },
      {
        icon: "board" as IconName,
        title: "ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയർ / ERP / CRM",
        body: "സ്റ്റോക്ക്, സ്റ്റാഫ് ഹാജർ, കണക്കുകൾ, ഉപഭോക്താക്കൾ എന്നിവ കൈകാര്യം ചെയ്യാനുള്ള സിസ്റ്റങ്ങൾ.",
      },
      {
        icon: "phone" as IconName,
        title: "മൊബൈൽ ആപ്പ്",
        body: "കസ്റ്റമർ ബുക്കിംഗ്, ലോയൽറ്റി, ഫീൽഡ് ടീം എന്നിവയ്ക്കുള്ള വൃത്തിയുള്ള ആൻഡ്രോയിഡ്, iOS ആപ്പുകൾ.",
      },
      {
        icon: "trendUp" as IconName,
        title: "വെബ്സൈറ്റ് റീഡിസൈൻ & SEO",
        body: "Google-ൽ കൂടുതൽ ദൃശ്യതയ്ക്കും മൊബൈൽ വേഗതയ്ക്കുമായി പഴയ വെബ്സൈറ്റുകൾ പുതുക്കുക.",
      },
    ],
  },
  servicesPage: {
    eyebrow: "സേവനങ്ങൾ",
    title: "മൂല്യം നൽകുന്ന സിസ്റ്റങ്ങൾ.",
    body: "കേരളത്തിലെ ബിസിനസുകൾക്ക് കൂടുതൽ വിൽക്കാനും സമയം ലാഭിക്കാനും ഓൺലൈനിൽ മികച്ചതായി കാണാനും ആറ് വഴികൾ. ഓരോ പ്രോജക്ടും എഴുതിയ സ്കോപ്പും നിശ്ചിത വിലയുമായി ആരംഭിക്കുന്നു.",
    detailEyebrow: "നിങ്ങൾക്ക് ലഭിക്കുന്നത്",
    detailTitle: "ഓരോ സേവനവും വിശദമായി.",
    detailBody: "ഏറ്റവും അനുയോജ്യമായത് തിരഞ്ഞെടുക്കുക—അല്ലെങ്കിൽ രണ്ട് മിനിറ്റ് ഫൈൻഡർ ചെയ്ത് ഞങ്ങളെ തിരഞ്ഞെടുക്കാൻ അനുവദിക്കുക.",
    included: "ഇതിൽ ഉൾപ്പെടുന്നു",
    startLink: "ഈ സേവനത്തെക്കുറിച്ച് സംസാരിക്കുക",
    modelsEyebrow: "പ്രവർത്തന മാതൃകകൾ",
    modelsTitle: "ഞങ്ങളോടൊപ്പം പ്രവർത്തിക്കാൻ മൂന്ന് വഴികൾ.",
    modelsBody: "ഒരേ നിലവാരമുള്ള എഞ്ചിനീയറിംഗ്, വ്യത്യസ്ത വലുപ്പത്തിലുള്ള പ്രോജക്ടുകൾ.",
    models: [
      {
        name: "ലോഞ്ച്",
        summary: "വെബ്സൈറ്റ് അല്ലെങ്കിൽ സ്റ്റോർ, രണ്ടാഴ്ചയിൽ ലൈവ്.",
        points: [
          "ഒരു നിശ്ചിത വിലയിൽ ഡിസൈനും നിർമ്മാണവും",
          "UPI, വാട്സ്ആപ്പ്, Google Maps ബന്ധിപ്പിച്ചത്",
          "ലോഞ്ചിന് ശേഷം 30 ദിവസം അറ്റകുറ്റപ്പണി",
        ],
      },
      {
        name: "ഓട്ടോമേറ്റ്",
        summary: "ആവർത്തന ജോലികൾ ആദ്യം ഒഴിവാക്കുക.",
        points: [
          "വാട്സ്ആപ്പ് ഓർഡർ, ബുക്കിംഗ് ഫ്ലോകൾ",
          "GST ഇൻവോയ്സുകളും പേയ്മെന്റ് ലിങ്കുകളും",
          "തത്സമയ അന്വേഷണങ്ങളുള്ള സ്റ്റാഫ് ഡാഷ്ബോർഡ്",
        ],
      },
      {
        name: "നിർമ്മിക്കുക & വളരുക",
        summary: "ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയറും മൊബൈൽ ആപ്പുകളും.",
        points: [
          "ഘട്ടം ഘട്ടമായുള്ള ബില്ലിംഗ്",
          "സ്റ്റോക്ക്, ബില്ലിംഗ്, സ്റ്റാഫ്, റിപ്പോർട്ടുകൾ",
          "മാസവിലയിൽ തുടർച്ചയായ പിന്തുണ",
        ],
      },
    ],
    ctaTitle: "ഏത് സേവനമാണ് അനുയോജ്യം എന്ന് ഉറപ്പില്ലേ?",
    ctaBody: "ഫൈൻഡർ ആറ് ചോദ്യങ്ങൾ ചോദിച്ച് ഒരു വഴി ശുപാർശ ചെയ്യും—ബാധ്യതയില്ല.",
    ctaButton: "2 മിനിറ്റ് ക്വിസ് എടുക്കുക",
  },
  solutionsPage: {
    eyebrow: "പരിഹാരങ്ങൾ",
    title: "സാങ്കേതികവിദ്യയിൽ നിന്നല്ല, നിങ്ങളുടെ ബിസിനസിൽ നിന്ന് തുടങ്ങുക.",
    body: "കേരളത്തിലെ ഓരോ വ്യാപാരവും അൽപ്പം വ്യത്യസ്തമാണ്. നിങ്ങളുടെ മേഖലയിലെ ബിസിനസുകൾ സാധാരണ എവിടെനിന്ന് തുടങ്ങുന്നു, അത് പ്രായോഗികമായി എങ്ങനെ ഇരിക്കും എന്ന് കാണുക.",
    industriesEyebrow: "ബിസിനസ് തരം അനുസരിച്ച്",
    industriesTitle: "നിങ്ങളുടെ മേഖലയിലെ ബിസിനസുകൾ ഇവിടെ തുടങ്ങുന്നു.",
    industries: [
      {
        icon: "bag" as IconName,
        title: "റീട്ടെയിൽ & കടകൾ",
        body: "UPI ഓർഡറുകൾ സ്വീകരിക്കുന്ന, സ്റ്റോക്ക് ട്രാക്ക് ചെയ്യുന്ന, ഓർഡർ തയ്യാറാകുമ്പോൾ വാട്സ്ആപ്പ് അറിയിപ്പ് അയക്കുന്ന സ്റ്റോർ.",
      },
      {
        icon: "verified" as IconName,
        title: "ക്ലിനിക്കുകൾ, സലൂണുകൾ, സേവനങ്ങൾ",
        body: "ഓൺലൈൻ ബുക്കിംഗ്, സ്വയം ഓർമ്മപ്പെടുത്തലുകൾ, ഫോൺ കോളുകൾ കൈകാര്യം ചെയ്യുന്നത് നിർത്താൻ ലളിതമായ ഡാഷ്ബോർഡ്.",
      },
      {
        icon: "note" as IconName,
        title: "റെസ്റ്റോറന്റുകൾ & ഹോസ്പിറ്റാലിറ്റി",
        body: "ഇരിപ്പിടം അല്ലെങ്കിൽ ഡെലിവറി ഓർഡറുകളുള്ള മെനു സൈറ്റ്, വരാതിരിക്കുന്നത് കുറയ്ക്കാൻ വാട്സ്ആപ്പ് സ്ഥിരീകരണങ്ങൾ.",
      },
      {
        icon: "box" as IconName,
        title: "നിർമ്മാതാക്കൾ & മൊത്തവ്യാപാരികൾ",
        body: "ഗോഡൗണുകളിലെ സ്റ്റോക്ക്, GST ബില്ലിംഗ്, ഡീലർ അക്കൗണ്ടുകൾ—അക്കൗണ്ടന്റിന് വായിക്കാവുന്ന ഒരു സിസ്റ്റത്തിൽ.",
      },
      {
        icon: "bolt" as IconName,
        title: "സ്റ്റാർട്ടപ്പുകൾ & പുതിയ സംരംഭങ്ങൾ",
        body: "വിശ്വസനീയമായ ലോഞ്ച് സൈറ്റ്, ലളിതമായ കസ്റ്റമർ പോർട്ടൽ, ആവശ്യം വരുമ്പോൾ മൊബൈൽ ആപ്പ്.",
      },
    ],
    stepsEyebrow: "ഫൈൻഡർ എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    stepsTitle: "ആറ് ചോദ്യങ്ങൾ. ഒരു വ്യക്തമായ ശുപാർശ.",
    steps: [
      {
        title: "മേഖല പറയുക",
        body: "കട, ക്ലിനിക്, റെസ്റ്റോറന്റ്, നിർമ്മാതാവ് അല്ലെങ്കിൽ സ്റ്റാർട്ടപ്പ്—നിങ്ങളുടെ രീതിക്ക് അനുസരിച്ച് ചോദ്യങ്ങൾ മാറും.",
      },
      {
        title: "ലക്ഷ്യങ്ങൾ തിരഞ്ഞെടുക്കുക",
        body: "കൂടുതൽ ഉപഭോക്താക്കൾ, ഓൺലൈൻ വിൽപ്പന, കുറഞ്ഞ കൈകൊണ്ടുള്ള ജോലി, രേഖകൾക്കുള്ള സിസ്റ്റം. ഓരോ മറുപടിയും ഞങ്ങൾ തൂക്കിനോക്കും.",
      },
      {
        title: "നിങ്ങളുടെ പൊരുത്തം കാണുക",
        body: "പൊരുത്ത സ്കോറോടുകൂടിയ പ്രധാന ശുപാർശയും പരിഗണിക്കേണ്ട രണ്ട് ബദലുകളും കാണാം.",
      },
    ],
    compareEyebrow: "പെട്ടെന്നുള്ള വഴികാട്ടി",
    compareTitle: "ഇത് നിങ്ങളെപ്പോലെ തോന്നുന്നുവെങ്കിൽ…",
    compare: [
      { need: "Google-ൽ ആരും നിങ്ങളെ കണ്ടെത്തുന്നില്ല", solution: "ബിസിനസ് വെബ്സൈറ്റ് + ലോക്കൽ SEO" },
      { need: "ഓൺലൈനിൽ വിൽക്കണം", solution: "UPI-യോടുകൂടിയ ഇ-കൊമേഴ്സ് സ്റ്റോർ" },
      { need: "വാട്സ്ആപ്പ് ഓർഡറുകൾ ദിവസം മുഴുവൻ എടുക്കുന്നു", solution: "ബിസിനസ് ഓട്ടോമേഷൻ സ്യൂട്ട്" },
      { need: "സ്റ്റോക്കും കണക്കുകളും നോട്ട്ബുക്കിലാണ്", solution: "ഇഷ്ടാനുസൃത ERP / സോഫ്റ്റ്വെയർ" },
      { need: "ഉപഭോക്താക്കൾ ആപ്പ് ചോദിക്കുന്നു", solution: "Android & iOS മൊബൈൽ ആപ്പ്" },
    ],
    ctaTitle: "രണ്ട് മിനിറ്റിൽ ശുപാർശ നേടുക.",
    ctaBody:
      "ദ്വിഭാഷാ, വോയ്സ് പിന്തുണയുള്ളതും സ്വകാര്യവും—നിങ്ങൾ ബന്ധപ്പെടാൻ തീരുമാനിക്കുന്നതുവരെ മറുപടികൾ ഈ ബ്രൗസറിൽ മാത്രം.",
    ctaButton: "ക്വിസ് ആരംഭിക്കുക",
  },
  quizBanner: {
    eyebrow: "ഇംഗ്ലീഷ് & മലയാളം · വോയ്സ് പിന്തുണ",
    title: "എവിടെനിന്ന് തുടങ്ങണം എന്ന് ഉറപ്പില്ലേ? 2 മിനിറ്റിൽ നിങ്ങളുടെ കൃത്യമായ പരിഹാരം കണ്ടെത്തുക.",
    body: "നിങ്ങളുടെ ബിസിനസിനെക്കുറിച്ച് 6 ലളിതമായ ചോദ്യങ്ങൾ—ഇംഗ്ലീഷിലോ മലയാളത്തിലോ, വോയ്സ് വായനയോടെ—മറുപടി നൽകി വ്യക്തമായ ശുപാർശ നേടുക.",
    cta: "2 മിനിറ്റ് ക്വിസ് ആരംഭിക്കുക",
  },
  process: {
    eyebrow: "ഞങ്ങളുടെ പ്രക്രിയ",
    title: "ഞങ്ങൾ എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    steps: [
      {
        title: "കണ്ടെത്തൽ",
        body: "നിങ്ങളുടെ ബിസിനസ് ഇന്ന് എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് കേട്ടറിഞ്ഞ് ടെക്നോളജി സമയം ലാഭിക്കുന്നിടം കണ്ടെത്തുന്നു.",
      },
      {
        title: "രൂപകൽപ്പന",
        body: "പരിശീലനമില്ലാതെ ടീമിന് ഉപയോഗിക്കാവുന്ന വ്യക്തമായ സ്ക്രീനുകളും ലളിതമായ വർക്ക്ഫ്ലോകളും തയ്യാറാക്കുന്നു.",
      },
      {
        title: "നിർമ്മാണം",
        body: "സുതാര്യമായ പ്രതിവാര പുരോഗതിയോടെ വിശ്വസനീയവും വേഗതയേറിയതുമായ സോഫ്റ്റ്വെയർ നിർമ്മിക്കുന്നു.",
      },
      {
        title: "പിന്തുണ",
        body: "ലോഞ്ചിന് ശേഷവും പ്രതികരണക്ഷമമായ പ്രാദേശിക പിന്തുണയും മെച്ചപ്പെടുത്തലുകളും നൽകുന്നു.",
      },
    ],
  },
  about: {
    eyebrow: "എന്തുകൊണ്ട് ആർക്കിവെക്സ്",
    title: "കേരളത്തിലെ ബിസിനസുകൾക്കായി, കരുതലോടെ നിർമ്മിച്ചത്.",
    features: [
      {
        icon: "translate" as IconName,
        title: "ദ്വിഭാഷാ & പ്രാദേശിക",
        body: "നിങ്ങളുടെ ഭാഷ ഞങ്ങൾ സംസാരിക്കുന്നു; കേരളത്തിലെ റീട്ടെയിൽ, ക്ലിനിക്, സേവന മേഖലകളെ മനസ്സിലാക്കുന്നു.",
      },
      {
        icon: "verified" as IconName,
        title: "വ്യക്തമായ, നിശ്ചിത വില",
        body: "മറഞ്ഞ ചെലവുകളോ അനാവശ്യ സാങ്കേതിക സങ്കീർണ്ണതയോ ഇല്ലാത്ത സത്യസന്ധമായ പ്രൊപ്പോസലുകൾ.",
      },
      {
        icon: "speed" as IconName,
        title: "വിശ്വസനീയ പ്രകടനം",
        body: "പട്ടണങ്ങളിലും നഗരങ്ങളിലും എല്ലാ മൊബൈൽ നെറ്റ്വർക്കുകളിലും വേഗതയ്ക്കായി രൂപകൽപ്പന ചെയ്തത്.",
      },
      {
        icon: "headset" as IconName,
        title: "നേരിട്ടുള്ള വാട്സ്ആപ്പ് പിന്തുണ",
        body: "ടീമിന് സഹായമോ അപ്ഡേറ്റുകളോ വേണ്ടപ്പോഴെല്ലാം ഞങ്ങളുടെ എഞ്ചിനീയർമാരെ നേരിട്ട് ബന്ധപ്പെടുക.",
      },
    ],
    stats: [
      { value: "45+", label: "കേരളത്തിലെ ബിസിനസുകൾ" },
      { value: "98%", label: "കൃത്യസമയത്തുള്ള കൈമാറ്റം" },
      { value: "14 ദിവസം", label: "ശരാശരി വെബ്സൈറ്റ് ലോഞ്ച്" },
      { value: "100%", label: "ഇഷ്ടാനുസൃത കോഡ്" },
    ],
  },
  aboutPage: {
    eyebrow: "ആർക്കിവെക്സിനെക്കുറിച്ച്",
    title: "കേരളത്തിലെ ബിസിനസുകൾക്കായി, കരുതലോടെ നിർമ്മിച്ചത്.",
    body: "പത്ത് സ്ലൈഡുകളുള്ള ഡെക്ക് വിൽക്കുന്നതിനേക്കാൾ ഒരു സത്യസന്ധമായ സിസ്റ്റം നൽകാൻ ഇഷ്ടപ്പെടുന്ന കോഴിക്കോട്ടെ ചെറിയ ഡിസൈനർ-എഞ്ചിനീയർ ടീം.",
    storyEyebrow: "ഞങ്ങളുടെ കഥ",
    storyTitle: "ഞങ്ങൾ എന്തിനാണ് തുടങ്ങിയത്.",
    story: [
      "Archevix തുടങ്ങിയത് ഒരു ലളിതമായ അസ്വസ്ഥതയിൽ നിന്നാണ്: മികച്ച പ്രാദേശിക ബിസിനസുകൾ, മോശം ഉൽപ്പന്നങ്ങളുള്ള എതിരാളികളോട് തോൽക്കുന്നത് അവരുടെ വെബ്സൈറ്റ് മെച്ചമായതുകൊണ്ട് മാത്രം. അവർ സമീപിച്ച ഏജൻസികൾ ബിൽ കഴിഞ്ഞാൽ അപ്രത്യക്ഷരാകുകയോ സാങ്കേതിക ഭാഷയിൽ മുക്കിക്കളയുകയോ ചെയ്തു.",
      "അതിനാൽ ഞങ്ങൾ നേരെ വിപരീതം നിർമ്മിച്ചു. ചെറിയ ടീം, അനുഭവസമ്പന്നരായ എഞ്ചിനീയർമാർ, ലളിതമായ ഇംഗ്ലീഷും മലയാളവും, നിശ്ചിത വില, സ്റ്റാഫിന് ശരിക്കും ഉപയോഗിക്കാവുന്ന സിസ്റ്റങ്ങൾ. ഇന്ന് കേരളത്തിലുടനീളമുള്ള 45-ലധികം ബിസിനസുകൾക്ക് വെബ്സൈറ്റുകളും സ്റ്റോറുകളും ഓട്ടോമേഷനുകളും സോഫ്റ്റ്വെയറും ഞങ്ങൾ നോക്കുന്നു.",
    ],
    valuesEyebrow: "ഞങ്ങളുടെ മൂല്യങ്ങൾ",
    valuesTitle: "ഞങ്ങൾ വിട്ടുവീഴ്ച ചെയ്യാത്ത നാല് കാര്യങ്ങൾ.",
    promisesEyebrow: "വിശദാംശങ്ങൾ",
    promisesTitle: "ഞങ്ങളോടൊപ്പം പ്രവർത്തിക്കുന്നത് ഇങ്ങനെയാണ്.",
    promises: [
      {
        title: "നിർമ്മിക്കുന്നവരോട് നേരിട്ട് സംസാരിക്കാം",
        body: "അക്കൗണ്ട് മാനേജർമാരില്ല. പ്രോജക്ട് ചർച്ച ചെയ്യുന്നവർ തന്നെ അത് നിർമ്മിക്കുന്നു.",
      },
      {
        title: "നിശ്ചിത സ്കോപ്പ്, നിശ്ചിത വില",
        body: "തുടങ്ങുന്നതിന് മുൻപ് എഴുതിയ സ്കോപ്പ് അംഗീകരിക്കേണ്ടതുണ്ട്. അധിക ജോലികൾ നിർമ്മിക്കുന്നതിന് മുൻപ് വില അറിയിക്കും.",
      },
      {
        title: "എല്ലാ ആഴ്ചയും ഡെമോ",
        body: "സ്റ്റാറ്റസ് ഇമെയിലല്ല, എല്ലാ ആഴ്ചയും പ്രവർത്തിക്കുന്ന സോഫ്റ്റ്വെയർ കാണാം. മാറ്റങ്ങൾ നേരത്തെയും വിലകുറഞ്ഞതും ആകും.",
      },
      {
        title: "മറുപടി നൽകുന്ന പിന്തുണ",
        body: "ടീമിലേക്ക് നേരിട്ടുള്ള വാട്സ്ആപ്പ് ലൈൻ, ഓരോ ലോഞ്ചിനും ശേഷം 30 ദിവസത്തെ അറ്റകുറ്റപ്പണി.",
      },
    ],
    ctaTitle: "ടീമിനെ കാണണോ?",
    ctaBody: "ഞങ്ങൾ കോഴിക്കോട്ടുണ്ട്—കോഫി, കോൾ അല്ലെങ്കിൽ വാട്സ്ആപ്പ്, ഏതാണ് എളുപ്പമെന്ന് നിങ്ങൾ പറയുക.",
    ctaButton: "ബന്ധപ്പെടുക",
  },
  contact: {
    eyebrow: "ബന്ധപ്പെടുക",
    title: "നിങ്ങളുടെ പ്രോജക്ടിനെക്കുറിച്ച് സംസാരിക്കാം.",
    body: "നിങ്ങൾക്ക് വേണ്ടത് പറയുക. ഒരു പ്രവൃത്തിദിവസത്തിനുള്ളിൽ ഇംഗ്ലീഷിലോ മലയാളത്തിലോ ഞങ്ങൾ മറുപടി നൽകും.",
    officeLabel: "ഓഫീസ്",
    office: "പെരുവയൽ, കോഴിക്കോട്, കേരളം, ഇന്ത്യ",
    emailLabel: "ഇമെയിൽ",
    email: "business.archevix@gmail.com",
    whatsappLabel: "വാട്സ്ആപ്പ്",
    whatsapp: "+91 94962 40561",
    instagramLabel: "ഇൻസ്റ്റാഗ്രാം",
    instagram: "@archevix.in",
    name: "പേര്",
    namePlaceholder: "നിങ്ങളുടെ പൂർണ്ണ നാമം",
    phone: "ഫോൺ / വാട്സ്ആപ്പ്",
    phonePlaceholder: "+91 94962 40561",
    emailField: "ഇമെയിൽ",
    emailPlaceholder: "you@yourbusiness.in",
    message: "സന്ദേശം",
    messagePlaceholder: "നിങ്ങളുടെ ബിസിനസിനെക്കുറിച്ചും നിർമ്മിക്കാൻ ആഗ്രഹിക്കുന്നതിനെക്കുറിച്ചും ചുരുക്കത്തിൽ പറയുക...",
    submit: "സൗജന്യ കൺസൾട്ടേഷൻ ആവശ്യപ്പെടുക",
    sending: "അയയ്ക്കുന്നു…",
    sent: "നന്ദി — നിങ്ങളുടെ അന്വേഷണം ഞങ്ങൾക്ക് ലഭിച്ചു. ഒരു പ്രവൃത്തിദിവസത്തിനുള്ളിൽ മറുപടി നൽകും.",
    error: "ഇപ്പോൾ അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ +91 94962 40561 എന്ന നമ്പറിൽ വാട്സ്ആപ്പ് ചെയ്യുക.",
    sentTitle: "അന്വേഷണം അയച്ചു",
    errorTitle: "അയയ്ക്കാനായില്ല",
    dismiss: "അറിയിപ്പ് അടയ്ക്കുക",
    note: "നിങ്ങളുടെ വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കുകയും ഈ അന്വേഷണത്തിന് മറുപടി നൽകാൻ മാത്രം ഉപയോഗിക്കുകയും ചെയ്യും. ഒരു പ്രവൃത്തിദിവസത്തിനുള്ളിൽ ഞങ്ങൾ മറുപടി നൽകും.",
  },
  contactPage: {
    eyebrow: "ബന്ധപ്പെടുക",
    title: "നിങ്ങൾ നിർമ്മിക്കുന്നത് എന്താണെന്ന് പറയുക.",
    body: "ഒരു ചെറിയ സന്ദേശം മതി. ശരിയായ ചോദ്യങ്ങൾ, ഏകദേശ സമയം, നിശ്ചിത വില എന്നിവയുമായി ഞങ്ങൾ മറുപടി നൽകും—സാധാരണ ഒരു പ്രവൃത്തിദിവസത്തിനുള്ളിൽ.",
    promiseLabel: "ഞങ്ങളുടെ വാഗ്ദാനം",
    promiseTitle: "നിങ്ങൾ എഴുതിയതിന് ശേഷം എന്ത് സംഭവിക്കും.",
    promiseBody:
      "ഓട്ടോമേറ്റഡ് മെസേജല്ല, ഒരു എഞ്ചിനീയറിൽ നിന്നുള്ള യഥാർത്ഥ മറുപടിയാണ് ലഭിക്കുക. ഞങ്ങൾ ശരിയായ തിരഞ്ഞെടുപ്പല്ലെങ്കിൽ അത് പറയും, മികച്ച ഒരു വഴി ചൂണ്ടിക്കാണിക്കും.",
    faqEyebrow: "ചോദിക്കുന്നതിന് മുൻപ്",
    faqTitle: "സാധാരണ ചോദ്യങ്ങൾ",
    faq: [
      {
        q: "വെബ്സൈറ്റ് എത്ര സമയമെടുക്കും?",
        a: "മിക്ക ബിസിനസ് വെബ്സൈറ്റുകളും 10–14 ദിവസത്തിൽ ലൈവാകും. സ്റ്റോറുകളും ഓട്ടോമേഷനുകളും സാധാരണ 2–3 ആഴ്ച.",
      },
      {
        q: "കേരളത്തിന് പുറത്തുള്ള ബിസിനസുകളുമായി പ്രവർത്തിക്കുന്നുണ്ടോ?",
        a: "ഉണ്ട്. ഇന്ത്യയിലും ഗൾഫിലും റിമോട്ടായി പ്രവർത്തിക്കുന്നു; ആവശ്യമെങ്കിൽ കോഴിക്കോട്ട് നേരിട്ട് കാണാം.",
      },
      {
        q: "ഒരു പ്രോജക്ടിന് എത്ര ചെലവാകും?",
        a: "വെബ്സൈറ്റുകൾ സാധാരണ ₹35,000 മുതൽ ആരംഭിക്കുന്നു; കസ്റ്റം സിസ്റ്റങ്ങൾ സ്കോപ്പ് അനുസരിച്ച് വില നൽകും. തുടങ്ങുന്നതിന് മുൻപ് എഴുതിയ നിശ്ചിത വില ലഭിക്കും.",
      },
      {
        q: "കോഡും അക്കൗണ്ടുകളും ആരുടേതാണ്?",
        a: "നിങ്ങളുടേതാണ്. ഡൊമെയ്ൻ, ഹോസ്റ്റിംഗ്, പേയ്മെന്റ് അക്കൗണ്ടുകൾ, സോഴ്സ് കോഡ് എന്നിവ നിങ്ങളുടെ പേരിൽ കൈമാറും.",
      },
    ],
  },
  footer: {
    tagline: "CRAFTED IN CODE",
    description:
      "വെബ്സൈറ്റുകളും ഓൺലൈൻ സ്റ്റോറുകളും ഓട്ടോമേഷനും ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയറും വളരുന്ന ബിസിനസുകൾക്കായി നിർമ്മിക്കുന്ന കോഴിക്കോട്ടെ ചെറിയ, അനുഭവസമ്പന്ന ടീം.",
    servicesTitle: "സേവനങ്ങൾ",
    companyTitle: "കമ്പനി",
    contactTitle: "ബന്ധപ്പെടുക",
    serviceLinks: [
      { label: "ബിസിനസ് വെബ്സൈറ്റുകൾ", href: "/services" },
      { label: "ഇ-കൊമേഴ്സ് സ്റ്റോറുകൾ", href: "/services" },
      { label: "വാട്സ്ആപ്പ് ഓട്ടോമേഷൻ", href: "/services" },
      { label: "ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയർ & ERP", href: "/services" },
      { label: "മൊബൈൽ ആപ്പുകൾ", href: "/services" },
    ],
    hours: "തിങ്കൾ–ശനി · രാവിലെ 9:30 – വൈകുന്നേരം 6:30 IST",
    backToTop: "മുകളിലേക്ക്",
    links: ["ഹോം", "സേവനങ്ങൾ", "പരിഹാരങ്ങൾ", "ഞങ്ങളെക്കുറിച്ച്", "ബന്ധപ്പെടുക"],
    rights: "© 2026 Archevix. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",
    location: "പെരുവയൽ, കോഴിക്കോട്, കേരളം, ഇന്ത്യ",
  },
  language: { label: "ഭാഷ", en: "EN", ml: "മലയാളം" },
};

export const landingCopy = { en, ml } satisfies Record<Lang, typeof en>;
export type LandingCopy = typeof en;

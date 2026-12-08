import type { IconName } from "@/components/icon";
import type { Lang } from "@/lib/i18n";

export type Localized = { en: string; ml: string };

export type ServiceId = "website" | "ecommerce" | "automation" | "software" | "mobile" | "redesign";

export type QuizOption = {
  id: string;
  label: Localized;
  icon: IconName;
  scores: Partial<Record<ServiceId, number>>;
};

export type QuizQuestion = {
  id: string;
  title: Localized;
  helper?: Localized;
  type: "single" | "multi";
  options: QuizOption[];
};

export type Answers = Record<string, string[]>;

export type Service = {
  id: ServiceId;
  title: Localized;
  icon: IconName;
  summary: Localized;
  bullets: Localized[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "business",
    title: {
      en: "What kind of business do you run?",
      ml: "നിങ്ങൾ ഏത് തരത്തിലുള്ള ബിസിനസ് നടത്തുന്നു?",
    },
    helper: {
      en: "This helps us match the workflow you already use.",
      ml: "നിങ്ങൾ ഇപ്പോൾ ഉപയോഗിക്കുന്ന രീതിക്ക് അനുയോജ്യമായ പരിഹാരം കണ്ടെത്താൻ ഇത് സഹായിക്കും.",
    },
    type: "single",
    options: [
      {
        id: "retail",
        label: { en: "Shop or Retail", ml: "കട or റീട്ടെയിൽ" },
        icon: "bag",
        scores: { ecommerce: 3, automation: 2, software: 1 },
      },
      {
        id: "services",
        label: { en: "Clinic, Salon or Services", ml: "ക്ലിനിക്, സലൂൺ or സേവനങ്ങൾ" },
        icon: "verified",
        scores: { website: 2, automation: 3, software: 2 },
      },
      {
        id: "hospitality",
        label: { en: "Restaurant or Hospitality", ml: "റെസ്റ്റോറന്റ് or ഹോസ്പിറ്റാലിറ്റി" },
        icon: "note",
        scores: { website: 2, ecommerce: 1, automation: 2, mobile: 1 },
      },
      {
        id: "manufacturing",
        label: { en: "Manufacturer or Wholesaler", ml: "നിർമ്മാതാവ് or മൊത്തവ്യാപാരി" },
        icon: "box",
        scores: { software: 3, automation: 2, website: 1 },
      },
      {
        id: "startup",
        label: { en: "Startup or Other", ml: "സ്റ്റാർട്ടപ്പ് or മറ്റുള്ളവ" },
        icon: "bolt",
        scores: { website: 2, mobile: 2, software: 2 },
      },
    ],
  },
  {
    id: "goal",
    title: {
      en: "What is your main goal right now?",
      ml: "ഇപ്പോൾ നിങ്ങളുടെ പ്രധാന ലക്ഷ്യം എന്താണ്?",
    },
    type: "single",
    options: [
      {
        id: "customers",
        label: { en: "Get more customers online", ml: "കൂടുതൽ ഉപഭോക്താക്കളെ ഓൺലൈനിൽ നേടുക" },
        icon: "personSearch",
        scores: { website: 3, redesign: 3, ecommerce: 1 },
      },
      {
        id: "sell",
        label: { en: "Sell products online", ml: "ഉൽപ്പന്നങ്ങൾ ഓൺലൈനിൽ വിൽക്കുക" },
        icon: "cart",
        scores: { ecommerce: 4, website: 1 },
      },
      {
        id: "manual",
        label: { en: "Reduce manual work", ml: "കൈകൊണ്ടുള്ള ജോലി കുറയ്ക്കുക" },
        icon: "bolt",
        scores: { automation: 4, software: 2 },
      },
      {
        id: "records",
        label: {
          en: "Manage billing, staff and records",
          ml: "ബില്ലിംഗ്, സ്റ്റാഫ്, രേഖകൾ നിയന്ത്രിക്കുക",
        },
        icon: "receiptLong",
        scores: { software: 4, automation: 2 },
      },
      {
        id: "app",
        label: { en: "Build my own app", ml: "സ്വന്തം ആപ്പ് നിർമ്മിക്കുക" },
        icon: "phone",
        scores: { mobile: 4 },
      },
    ],
  },
  {
    id: "team",
    title: {
      en: "How big is your team?",
      ml: "നിങ്ങളുടെ ടീം എത്ര വലുതാണ്?",
    },
    type: "single",
    options: [
      {
        id: "solo",
        label: { en: "Just me", ml: "ഞാൻ മാത്രം" },
        icon: "personSearch",
        scores: { website: 2, automation: 1, redesign: 1 },
      },
      {
        id: "small",
        label: { en: "2–5 people", ml: "2–5 പേർ" },
        icon: "badge",
        scores: { website: 2, automation: 2, ecommerce: 1 },
      },
      {
        id: "mid",
        label: { en: "6–25 people", ml: "6–25 പേർ" },
        icon: "board",
        scores: { software: 2, automation: 2 },
      },
      {
        id: "large",
        label: { en: "26+ people", ml: "26+ പേർ" },
        icon: "chart",
        scores: { software: 3, mobile: 1 },
      },
    ],
  },
  {
    id: "tasks",
    title: {
      en: "Which tasks take most of your team's time?",
      ml: "നിങ്ങളുടെ ടീമിന്റെ ഏറ്റവും കൂടുതൽ സമയം എടുക്കുന്ന ജോലികൾ ഏതാണ്?",
    },
    // helper: {
    //   en: "Select all that apply.",
    //   ml: "ബാധകമായവയെല്ലാം തിരഞ്ഞെടുക്കുക.",
    // },
    type: "multi",
    options: [
      {
        id: "orders",
        label: { en: "Orders and bookings", ml: "ഓർഡറുകളും ബുക്കിംഗുകളും" },
        icon: "note",
        scores: { ecommerce: 2, automation: 2 },
      },
      {
        id: "billing",
        label: { en: "Billing and invoices", ml: "ബില്ലിംഗും ഇൻവോയ്സുകളും" },
        icon: "receipt",
        scores: { automation: 2, software: 2 },
      },
      {
        id: "whatsapp",
        label: { en: "Customer messages on WhatsApp", ml: "വാട്സ്ആപ്പ് സന്ദേശങ്ങൾ" },
        icon: "chat",
        scores: { automation: 3 },
      },
      {
        id: "stock",
        label: { en: "Stock and inventory", ml: "സ്റ്റോക്കും ഇൻവെന്ററിയും" },
        icon: "box",
        scores: { software: 3, ecommerce: 1 },
      },
      {
        id: "reports",
        label: { en: "Reports and accounts", ml: "റിപ്പോർട്ടുകളും കണക്കുകളും" },
        icon: "chart",
        scores: { software: 3 },
      },
      {
        id: "attendance",
        label: { en: "Attendance and payroll", ml: "ഹാജരും ശമ്പളവും" },
        icon: "badge",
        scores: { software: 2, mobile: 1 },
      },
    ],
  },
  {
    id: "channel",
    title: {
      en: "How do your customers reach you today?",
      ml: "ഇന്ന് ഉപഭോക്താക്കൾ നിങ്ങളെ എങ്ങനെ സമീപിക്കുന്നു?",
    },
    type: "single",
    options: [
      {
        id: "whatsapp",
        label: { en: "Mostly WhatsApp messages", ml: "കൂടുതലും വാട്സ്ആപ്പ് സന്ദേശങ്ങൾ" },
        icon: "chat",
        scores: { automation: 2, mobile: 1 },
      },
      {
        id: "calls",
        label: { en: "Phone calls", ml: "ഫോൺ കോളുകൾ" },
        icon: "phone",
        scores: { automation: 1, software: 1 },
      },
      {
        id: "walkin",
        label: { en: "Walk-in customers", ml: "നേരിട്ട് എത്തുന്ന ഉപഭോക്താക്കൾ" },
        icon: "pin",
        scores: { website: 2, redesign: 1 },
      },
      {
        id: "online",
        label: { en: "Website or social media", ml: "വെബ്സൈറ്റ് അല്ലെങ്കിൽ സോഷ്യൽ മീഡിയ" },
        icon: "globe",
        scores: { redesign: 2, ecommerce: 1 },
      },
    ],
  },
  {
    id: "timeline",
    title: {
      en: "When would you like to get started?",
      ml: "എപ്പോൾ ആരംഭിക്കാൻ ആഗ്രഹിക്കുന്നു?",
    },
    type: "single",
    options: [
      {
        id: "now",
        label: { en: "As soon as possible", ml: "കഴിയുന്നത്ര വേഗം" },
        icon: "speed",
        scores: { website: 2, automation: 1 },
      },
      {
        id: "quarter",
        label: { en: "Within 1–3 months", ml: "1–3 മാസത്തിനുള്ളിൽ" },
        icon: "note",
        scores: { ecommerce: 1, website: 1, automation: 1 },
      },
      {
        id: "half",
        label: { en: "In 3–6 months", ml: "3–6 മാസത്തിനുള്ളിൽ" },
        icon: "chart",
        scores: { software: 3, mobile: 2 },
      },
      {
        id: "exploring",
        label: { en: "Just exploring for now", ml: "ഇപ്പോൾ പരിശോധിക്കുക മാത്രം" },
        icon: "globe",
        scores: { redesign: 1, software: 1 },
      },
    ],
  },
];

export const services: Service[] = [
  {
    id: "website",
    title: { en: "Business Website", ml: "ബിസിനസ് വെബ്സൈറ്റ്" },
    icon: "globe",
    summary: {
      en: "A fast, credible website that turns local searches into enquiries—built to work on every phone in Kerala.",
      ml: "പ്രാദേശിക തിരച്ചിലുകളെ അന്വേഷണങ്ങളാക്കി മാറ്റുന്ന വേഗതയേറിയ, വിശ്വസനീയ വെബ്സൈറ്റ്—കേരളത്തിലെ എല്ലാ ഫോണുകളിലും പ്രവർത്തിക്കുന്നത്.",
    },
    bullets: [
      { en: "Mobile-first pages that load in under 2 seconds", ml: "2 സെക്കൻഡിൽ താഴെ ലോഡ് ചെയ്യുന്ന മൊബൈൽ-ഫസ്റ്റ് പേജുകൾ" },
      { en: "Enquiry forms, WhatsApp click-to-chat and Google Maps", ml: "എൻക്വയറി ഫോമുകൾ, വാട്സ്ആപ്പ് ക്ലിക്ക്-ടു-ചാറ്റ്, Google Maps" },
      { en: "Local SEO setup for your town and district", ml: "നിങ്ങളുടെ നഗരത്തിനും ജില്ലയ്ക്കുമായി ലോക്കൽ SEO ക്രമീകരണം" },
      { en: "Easy content updates after launch", ml: "ലോഞ്ചിന് ശേഷം എളുപ്പത്തിൽ ഉള്ളടക്കം മാറ്റാം" },
    ],
  },
  {
    id: "ecommerce",
    title: { en: "E-commerce Store", ml: "ഇ-കൊമേഴ്സ് സ്റ്റോർ" },
    icon: "bag",
    summary: {
      en: "Sell online with UPI checkout, delivery slots and a catalogue your team can update without help.",
      ml: "UPI ചെക്ക്ഔട്ട്, ഡെലിവറി സ്ലോട്ടുകൾ, സഹായമില്ലാതെ ടീമിന് അപ്ഡേറ്റ് ചെയ്യാവുന്ന കാറ്റലോഗ്—ഓൺലൈനിൽ വിൽക്കുക.",
    },
    bullets: [
      { en: "UPI and card checkout, ready for Indian payments", ml: "UPI, കാർഡ് ചെക്ക്ഔട്ട്—ഇന്ത്യൻ പേയ്മെന്റുകൾക്ക് തയ്യാർ" },
      { en: "Shipping and delivery tracking", ml: "ഷിപ്പിംഗും ഡെലിവറി ട്രാക്കിംഗും" },
      { en: "Simple product catalogue and low-stock alerts", ml: "ലളിതമായ പ്രൊഡക്ട് കാറ്റലോഗും സ്റ്റോക്ക് അലർട്ടുകളും" },
      { en: "WhatsApp notifications for new orders", ml: "പുതിയ ഓർഡറുകൾക്ക് വാട്സ്ആപ്പ് അറിയിപ്പുകൾ" },
    ],
  },
  {
    id: "automation",
    title: { en: "Business Automation Suite", ml: "ബിസിനസ് ഓട്ടോമേഷൻ സ്യൂട്ട്" },
    icon: "bolt",
    summary: {
      en: "Automate incoming customer orders on WhatsApp, generate instant GST bills, and sync daily updates without manual data entry.",
      ml: "വാട്സ്ആപ്പിൽ വരുന്ന ഓർഡറുകൾ സ്വയം കൈകാര്യം ചെയ്യുക, തൽക്ഷണ GST ബില്ലുകൾ തയ്യാറാക്കുക, കൈകൊണ്ടുള്ള ഡാറ്റാ എൻട്രി ഒഴിവാക്കുക.",
    },
    bullets: [
      { en: "Automated WhatsApp order confirmations and alerts", ml: "വാട്സ്ആപ്പ് ഓർഡർ സ്ഥിരീകരണങ്ങളും അലർട്ടുകളും സ്വയമേവ" },
      { en: "One-click GST invoicing and payment links", ml: "ഒറ്റ ക്ലിക്കിൽ GST ഇൻവോയ്സിംഗും പേയ്മെന്റ് ലിങ്കുകളും" },
      { en: "Live booking and enquiry dashboard for your staff", ml: "സ്റ്റാഫിനായി തത്സമയ ബുക്കിംഗ്, അന്വേഷണ ഡാഷ്ബോർഡ്" },
      { en: "Ready to launch within 2–3 weeks", ml: "2–3 ആഴ്ചയ്ക്കുള്ളിൽ ലോഞ്ചിന് തയ്യാർ" },
    ],
  },
  {
    id: "software",
    title: { en: "Custom Software or ERP", ml: "ഇഷ്ടാനുസൃത സോഫ്റ്റ്വെയർ or ERP" },
    icon: "board",
    summary: {
      en: "A tailored system for stock, staff, billing and accounts—built around the way your business already works.",
      ml: "സ്റ്റോക്ക്, സ്റ്റാഫ്, ബില്ലിംഗ്, കണക്കുകൾ എന്നിവയ്ക്കായി നിങ്ങളുടെ ബിസിനസ് രീതിക്ക് അനുസൃതമായ സിസ്റ്റം.",
    },
    bullets: [
      { en: "Stock levels tracked across branches", ml: "എല്ലാ ബ്രാഞ്ചുകളിലെയും സ്റ്റോക്ക് ട്രാക്കിംഗ്" },
      { en: "GST billing with payment links", ml: "പേയ്മെന്റ് ലിങ്കുകളോടെ GST ബില്ലിംഗ്" },
      { en: "Staff attendance, payroll and role-based access", ml: "സ്റ്റാഫ് ഹാജർ, ശമ്പളം, റോൾ അനുസരിച്ചുള്ള ആക്സസ്" },
      { en: "Reports your accountant can use directly", ml: "നിങ്ങളുടെ അക്കൗണ്ടന്റിന് നേരിട്ട് ഉപയോഗിക്കാവുന്ന റിപ്പോർട്ടുകൾ" },
    ],
  },
  {
    id: "mobile",
    title: { en: "Mobile App", ml: "മൊബൈൽ ആപ്പ്" },
    icon: "phone",
    summary: {
      en: "A clean Android and iOS app for bookings, loyalty and field staff—light enough for everyday data plans.",
      ml: "ബുക്കിംഗ്, ലോയൽറ്റി, ഫീൽഡ് സ്റ്റാഫിനായി ലളിതമായ Android, iOS ആപ്പ്—ദൈനംദിന ഡാറ്റാ പ്ലാനുകൾക്ക് അനുയോജ്യം.",
    },
    bullets: [
      { en: "Booking and enquiry flows", ml: "ബുക്കിംഗ്, അന്വേഷണ ഫ്ലോകൾ" },
      { en: "Push notifications for offers and updates", ml: "ഓഫറുകൾക്കും അപ്ഡേറ്റുകൾക്കുമുള്ള പുഷ് നോട്ടിഫിക്കേഷനുകൾ" },
      { en: "Works on low-bandwidth mobile networks", ml: "കുറഞ്ഞ ബാൻഡ്വിഡ്ത്തിൽ പ്രവർത്തിക്കും" },
      { en: "One build for Android and iOS", ml: "ഒരു നിർമ്മാണത്തിൽ Android, iOS" },
    ],
  },
  {
    id: "redesign",
    title: { en: "Website Redesign & SEO", ml: "വെബ്സൈറ്റ് റീഡിസൈൻ & SEO" },
    icon: "trendUp",
    summary: {
      en: "Modernise an outdated site for speed, mobile usability and better visibility on Google.",
      ml: "വേഗതയ്ക്കും മൊബൈൽ ഉപയോഗത്തിനും Google-ൽ മികച്ച ദൃശ്യതയ്ക്കുമായി പഴയ സൈറ്റ് പുതുക്കുക.",
    },
    bullets: [
      { en: "Faster pages and a mobile-first layout", ml: "വേഗതയേറിയ പേജുകളും മൊബൈൽ-ഫസ്റ്റ് ലേഔട്ടും" },
      { en: "SEO foundations for local search", ml: "ലോക്കൽ സെർച്ചിനുള്ള SEO അടിസ്ഥാനം" },
      { en: "Existing content moved across, nothing lost", ml: "പഴയ ഉള്ളടക്കം നഷ്ടപ്പെടാതെ കൈമാറ്റം" },
      { en: "Clearer enquiry forms that convert", ml: "കൂടുതൽ അന്വേഷണങ്ങൾ നൽകുന്ന വ്യക്തമായ ഫോമുകൾ" },
    ],
  },
];

export function optionLabel(question: QuizQuestion, optionId: string, lang: Lang): string {
  const option = question.options.find((item) => item.id === optionId);
  return option ? option.label[lang] : optionId;
}

export const quizUi = {
  en: {
    backToHome: "Back to home",
    close: "Close",
    serviceFinder: "SERVICE FINDER",
    welcomeTitle: "Find the right solution for your business",
    welcomeBody: "Answer 6 quick questions. Takes about 2 minutes.",
    chooseLanguage: "Choose your preferred language",
    voiceNote: "Voice reading available in English & Malayalam",
    start: "Start",
    questionOf: (current: number, total: number) => `Question ${current} of ${total}`,
    selectAll: "Select all that apply",
    back: "Back",
    next: "Next",
    listen: "Listen",
    playing: "Playing",
    paused: "Paused",
    tapToListen: "Tap to listen",
    speed: "Speed",
    voice: "Voice",
    voiceFemale: "Female",
    voiceMale: "Male",
    voiceLoading: "Preparing audio",
    neuralNote: "Neural voice — reads Malayalam naturally, not with a Hindi voice",
    voiceFallback: "Couldn't load the neural voice. Check your connection and try again.",
    stepComplete: "Step 6 of 6 complete",
    contactEyebrow: "YOUR REPORT IS READY",
    contactTitle: "Almost done! Where should we send your recommendation?",
    name: "Name",
    phone: "Phone / WhatsApp",
    emailOptional: "Email (optional)",
    organisation: "Organisation name",
    consent: "I agree to receive my personalised solution report via WhatsApp or email from Archevix.",
    showRecommendation: "Show my recommendation",
    saving: "Saving your details…",
    saveError: "We couldn't save your details just now. Check your connection and try again.",
    requiredName: "Please enter your name.",
    requiredPhone: "Please enter a phone number we can reach you on.",
    invalidEmail: "Please enter a valid email address, or leave it empty.",
    requiredConsent: "Please tick the box so we can send your report.",
    resultEyebrow: "PERSONALISED RECOMMENDATION",
    resultTitle: "Your recommended solution",
    basedOn: "Based on",
    bestFit: "BEST FIT FOR YOUR BUSINESS",
    matchStrength: "Match strength",
    alsoRecommended: "Also recommended",
    bookConsultation: "Book a free consultation",
    chatWhatsApp: "Chat on WhatsApp",
    retake: "Retake quiz",
    listenToResult: "Listen to result",
    preparedFor: "Prepared for",
    incompleteTitle: "Your recommendation isn't ready yet",
    incompleteBody: "Answer the six questions and add your contact details to see your personalised recommendation.",
    startQuiz: "Start the quiz",
    savedNote: "Your answers stay in this browser. Nothing is sent until you choose to contact us.",
  },
  ml: {
    backToHome: "ഹോമിലേക്ക്",
    close: "അടയ്ക്കുക",
    serviceFinder: "സർവീസ് ഫൈൻഡർ",
    welcomeTitle: "നിങ്ങളുടെ ബിസിനസിന് അനുയോജ്യമായ പരിഹാരം കണ്ടെത്തുക",
    welcomeBody: "6 ലളിതമായ ചോദ്യങ്ങൾ. ഏകദേശം 2 മിനിറ്റ്.",
    chooseLanguage: "നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷ തിരഞ്ഞെടുക്കുക",
    voiceNote: "ഇംഗ്ലീഷിലും മലയാളത്തിലും വോയ്സ് വായന ലഭ്യമാണ്",
    start: "ആരംഭിക്കുക",
    questionOf: (current: number, total: number) => `ചോദ്യം ${current} / ${total}`,
    selectAll: "ബാധകമായവയെല്ലാം തിരഞ്ഞെടുക്കുക",
    back: "പിന്നോട്ട്",
    next: "അടുത്തത്",
    listen: "കേൾക്കുക",
    playing: "പ്ലേ ചെയ്യുന്നു",
    paused: "നിർത്തിവച്ചു",
    tapToListen: "കേൾക്കാൻ ടാപ്പ് ചെയ്യുക",
    speed: "വേഗത",
    voice: "ശബ്ദം",
    voiceFemale: "സ്ത്രീ ശബ്ദം",
    voiceMale: "പുരുഷ ശബ്ദം",
    voiceLoading: "ഓഡിയോ തയ്യാറാക്കുന്നു",
    neuralNote: "ന്യൂറൽ ശബ്ദം — ഹിന്ദി ശബ്ദമല്ല, മലയാളം വ്യക്തമായി വായിക്കുന്നു",
    voiceFallback: "ന്യൂറൽ ശബ്ദം ലോഡ് ചെയ്യാനായില്ല. കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
    stepComplete: "ഘട്ടം 6 / 6 പൂർത്തിയായി",
    contactEyebrow: "നിങ്ങളുടെ റിപ്പോർട്ട് തയ്യാർ",
    contactTitle: "ഏതാണ്ട് പൂർത്തിയായി! നിങ്ങളുടെ ശുപാർശ എങ്ങോട്ട് അയയ്ക്കണം?",
    name: "പേര്",
    phone: "ഫോൺ / വാട്സ്ആപ്പ്",
    emailOptional: "ഇമെയിൽ (ഐച്ഛികം)",
    organisation: "സ്ഥാപനത്തിന്റെ പേര്",
    consent: "Archevix-ൽ നിന്ന് വാട്സ്ആപ്പിലോ ഇമെയിലിലോ എന്റെ വ്യക്തിഗത ശുപാർശ റിപ്പോർട്ട് ലഭിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.",
    showRecommendation: "എന്റെ ശുപാർശ കാണിക്കുക",
    saving: "വിവരങ്ങൾ സൂക്ഷിക്കുന്നു…",
    saveError: "നിങ്ങളുടെ വിവരങ്ങൾ ഇപ്പോൾ സൂക്ഷിക്കാനായില്ല. കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
    requiredName: "ദയവായി നിങ്ങളുടെ പേര് നൽകുക.",
    requiredPhone: "ബന്ധപ്പെടാവുന്ന ഒരു ഫോൺ നമ്പർ നൽകുക.",
    invalidEmail: "സാധുവായ ഇമെയിൽ നൽകുക, അല്ലെങ്കിൽ ഒഴിവാക്കുക.",
    requiredConsent: "റിപ്പോർട്ട് അയയ്ക്കാൻ അനുവാദം നൽകുന്ന ബോക്സ് ടിക്ക് ചെയ്യുക.",
    resultEyebrow: "വ്യക്തിഗത ശുപാർശ",
    resultTitle: "നിങ്ങൾക്കായുള്ള പരിഹാരം",
    basedOn: "അടിസ്ഥാനമാക്കിയത്",
    bestFit: "നിങ്ങളുടെ ബിസിനസിന് ഏറ്റവും അനുയോജ്യം",
    matchStrength: "പൊരുത്തം",
    alsoRecommended: "കൂടാതെ ശുപാർശ ചെയ്യുന്നത്",
    bookConsultation: "സൗജന്യ കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക",
    chatWhatsApp: "വാട്സ്ആപ്പിൽ സംസാരിക്കുക",
    retake: "ക്വിസ് വീണ്ടും ചെയ്യുക",
    listenToResult: "ഫലം കേൾക്കുക",
    preparedFor: "തയ്യാറാക്കിയത്",
    incompleteTitle: "നിങ്ങളുടെ ശുപാർശ ഇനിയും തയ്യാറായിട്ടില്ല",
    incompleteBody: "ആറ് ചോദ്യങ്ങൾക്ക് മറുപടി നൽകി ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ നൽകിയാൽ നിങ്ങളുടെ വ്യക്തിഗത ശുപാർശ കാണാം.",
    startQuiz: "ക്വിസ് ആരംഭിക്കുക",
    savedNote: "നിങ്ങളുടെ മറുപടികൾ ഈ ബ്രൗസറിൽ മാത്രമേ സൂക്ഷിക്കുന്നുള്ളൂ. നിങ്ങൾ ബന്ധപ്പെടാൻ തീരുമാനിക്കുന്നതുവരെ ഒന്നും അയയ്ക്കില്ല.",
  },
};

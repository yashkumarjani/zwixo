// FILE: lib/servicePages.ts
import {
  PRICING_GROUPS,
  BUSINESS_MARKETING_DEMO_WA_TEXT,
  BUSINESS_MARKETING_NOTE,
  type FAQItem,
} from "./constants";
import type { ServicePricingGroup } from "../types";

export interface ServicePageConfig {
  slug: string;
  path: string;
  groupId: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  heroSummary: string;
  answerBox: string;
  highlights: { title: string; description: string }[];
  steps: { title: string; detail: string }[];
  comparisonNote?: string;
  scopeNote?: string;
  priceUnit: string;
  waText: string;
  waCtaLabel: string;
  beforeAfter?: {
    beforeImg: string;
    afterImg: string;
    beforeLabel: string;
    afterLabel: string;
    altPrefix: string;
    aspectClass?: string;
    objectFit?: "cover" | "contain";
  };
  faqs: FAQItem[];
  relatedGuides: { slug: string; title: string }[];
}

export function getPricingGroup(groupId: string): ServicePricingGroup {
  return PRICING_GROUPS.find((g) => g.id === groupId) || PRICING_GROUPS[0];
}

export const SERVICE_PAGES: ServicePageConfig[] = [
  {
    slug: "business-marketing",
    path: "/services/business-marketing",
    groupId: "business-marketing",
    badge: "Custom Brand Theme • Free AI Videos",
    title: "Business Marketing Posters & AI Videos in Ahmedabad & Gujarat",
    metaTitle: "Business Marketing Posters & AI Videos (Starts ₹2,999)",
    metaDescription:
      "Custom digital brand posters (8/month) & Free AI Videos for local businesses in Ahmedabad & Gujarat. Starts at ₹2,999 for 3 months (~₹104/poster on 12-month plan). 24h WhatsApp delivery.",
    serviceType: "Social Media Brand Posters & AI Video Marketing",
    heroSummary:
      "Consistent monthly social media posters matched to your business logo, colors, and contact details — delivered ready-to-post in 4:5 and 9:16 formats directly on WhatsApp.",
    answerBox:
      "ZWIXO Business Marketing packages start at ₹2,999 for 3 months (24 soft-copy posters + 1 Free AI Video), ₹5,499 for 6 months (48 posters + 2 Free AI Videos), and ₹9,999 for 12 months (96 posters + 3 Free AI Videos — approx. ₹104 per poster). It is a 100% digital soft-copy service designed for WhatsApp and Instagram.",
    highlights: [
      {
        title: "Custom Brand Consistency",
        description:
          "Every poster follows a custom theme tailored to your business information, brand colors, and logo — no mismatched templates.",
      },
      {
        title: "Free AI Videos Included",
        description:
          "Get 1 Free AI Video (3-month plan), 2 Free AI Videos (6-month plan), or 3 Free AI Videos (12-month plan) to boost reach on Reels and WhatsApp Status.",
      },
      {
        title: "WhatsApp & Instagram Ready",
        description:
          "Delivered in crisp 4:5 feed and 9:16 story/status digital soft-copy formats with 24 Hours Express Delivery.",
      },
      {
        title: "Built for Local Businesses",
        description:
          "Ideal for cafes, food brands, boutiques, clinics, salons, tutors, and growing businesses in Ahmedabad, Surat, Vadodara, Rajkot, and across India.",
      },
    ],
    steps: [
      {
        title: "Message on WhatsApp",
        detail: "Tap Get Free DEMO and share your business name, logo, and offer/category.",
      },
      {
        title: "Preview Your Custom Theme",
        detail: "See a demo poster aligned with your brand identity before committing.",
      },
      {
        title: "Receive Monthly Posters & AI Videos",
        detail: "Get 8 soft-copy posters per month in 4:5 / 9:16 plus your bonus AI Videos on WhatsApp.",
      },
    ],
    comparisonNote:
      "Gujarat market rate for 8 business posters per month ranges from ₹1,200 to ₹18,000 per month (AI video extra). With ZWIXO, effective cost starts around ₹104 per poster on the 12-month plan with Free AI Videos included.",
    scopeNote: `100% digital soft-copy service. ${BUSINESS_MARKETING_NOTE}`,
    priceUnit: "/ package",
    waText: BUSINESS_MARKETING_DEMO_WA_TEXT,
    waCtaLabel: "Get Free DEMO on WhatsApp",
    beforeAfter: {
      beforeImg: "/images/beforeProductV5.webp",
      afterImg: "/images/afterProductV5.webp",
      beforeLabel: "Raw Phone Photo",
      afterLabel: "Brand Poster",
      altPrefix: "ZWIXO Business Marketing custom brand poster example",
      aspectClass: "aspect-[9/16]",
      objectFit: "contain",
    },
    faqs: [
      {
        question: "How much do ZWIXO Business Marketing posters cost?",
        answer:
          "The 3 Months Package is ₹2,999 (24 posters + 1 Free AI Video, ~₹125/poster), the 6 Months Package is ₹5,499 (48 posters + 2 Free AI Videos, ~₹115/poster), and the 12 Months Package is ₹9,999 (96 posters + 3 Free AI Videos, ~₹104/poster).",
      },
      {
        question: "Are print files, flex banners, or editable source files included?",
        answer:
          "No. Business Marketing is strictly a 100% digital soft-copy service delivering ready-to-post 4:5 and 9:16 files for WhatsApp and Instagram plus MP4 AI Videos. Print, flex banners, and editable master/source files are not included.",
      },
      {
        question: "Can I see a sample before paying for a package?",
        answer:
          "Yes! Message ZWIXO on WhatsApp (+91 8320870517) to request a Free Demo matched to your business info and logo.",
      },
      {
        question: "How fast are posters delivered?",
        answer:
          "ZWIXO delivers with 24 Hours Express Delivery directly in your WhatsApp chat, with 1 free revision included per design package.",
      },
    ],
    relatedGuides: [
      {
        slug: "business-marketing-posters-gujarat-guide",
        title: "Business Marketing Poster Packages in Gujarat: Cost & What to Check",
      },
    ],
  },
  {
    slug: "photo-restoration",
    path: "/services/photo-restoration",
    groupId: "photo-restoration",
    badge: "Free AI Memory Video Included",
    title: "Old Photo Restoration & Free AI Memory Video in India",
    metaTitle: "Photo Restoration Service in Ahmedabad & India (₹499 + Free AI Video)",
    metaDescription:
      "Restore torn, faded, scratched, or black-and-white family photos into HD digital files starting at ₹499. Every restoration includes a 100% Free AI Animated Memory Video. 24h WhatsApp delivery.",
    serviceType: "Old Photo Restoration & Colorization",
    heroSummary:
      "Turn damaged, faded, scratched, or blurry heritage photos into sharp HD portraits — and watch them come alive with a complimentary AI Animated Memory Video.",
    answerBox:
      "ZWIXO Photo Restoration starts at ₹499 (Standard Restore), ₹699 (Premium Restore), and ₹999 (Heavy Restore). Every order includes 100% confidential handling on WhatsApp, 24–48 hour express delivery, 1 free revision, and a FREE AI Animated Memory Video gift.",
    highlights: [
      {
        title: "Damage, Scratch & Fade Repair",
        description:
          "Clean removal of dust, creases, cracks, faded contrast, and heavy tears while preserving genuine facial identity.",
      },
      {
        title: "Free AI Animated Memory Video",
        description:
          "Every photo restoration includes a complimentary MP4 video bringing natural blinks, gentle motion, and warm smiles to your restored portrait.",
      },
      {
        title: "100% Private & Confidential",
        description:
          "Personal and ancestral photographs stay strictly private and are never published publicly without explicit written consent.",
      },
      {
        title: "Direct WhatsApp Delivery",
        description:
          "No app downloads or sign-ups. Send a clear photo or scan on WhatsApp and receive HD digital files back within 24–48 hours.",
      },
    ],
    steps: [
      {
        title: "Send Your Old Photo on WhatsApp",
        detail: "Capture a clear, glare-free photo or scan of the print and send it to +91 8320870517.",
      },
      {
        title: "Confirm Restoration Tier",
        detail: "Gautami checks the damage level and confirms Standard (₹499), Premium (₹699), or Heavy (₹999).",
      },
      {
        title: "Receive Restored Photo + Free AI Video",
        detail: "Download your HD restored image and bonus AI Memory Video right in WhatsApp.",
      },
    ],
    priceUnit: "/ photo",
    waText: "Hi ZWIXO, I want to restore a photo and get the FREE AI Memory Video!",
    waCtaLabel: "Restore Photo on WhatsApp",
    beforeAfter: {
      beforeImg: "/images/beforeRestore.webp",
      afterImg: "/images/afterRestore.webp",
      beforeLabel: "Original",
      afterLabel: "Restored",
      altPrefix: "ZWIXO old family photo restoration before and after",
      aspectClass: "aspect-[3/4]",
      objectFit: "contain",
    },
    faqs: [
      {
        question: "How much does old photo restoration cost at ZWIXO?",
        answer:
          "Standard Restore is ₹499 (mild scratches, dust, color enhancement), Premium Restore is ₹699 (heavy scratch/tear repair and face detail restoration), and Heavy Restore is ₹999 (complete reconstruction and advanced manual coloring).",
      },
      {
        question: "Is the AI Memory Video really free with every restoration?",
        answer:
          "Yes. Every Photo Restoration order (₹499, ₹699, or ₹999) includes a complimentary AI Animated Memory Video delivered in HD MP4 format.",
      },
      {
        question: "Will my family photos remain private?",
        answer:
          "Yes — 100% confidential. ZWIXO never posts or shares customer photos publicly without explicit written consent.",
      },
      {
        question: "What if I want a small tweak after receiving the restored photo?",
        answer:
          "Every package includes 1 free revision. Share your feedback on WhatsApp and tweaks are refined within 4–6 hours.",
      },
    ],
    relatedGuides: [
      {
        slug: "photo-restoration-price-and-tips-india",
        title: "Old Photo Restoration in India: Pricing, Tips & Best Scan Quality",
      },
    ],
  },
  {
    slug: "wedding-countdown-posters",
    path: "/services/wedding-countdown-posters",
    groupId: "wedding-posters",
    badge: "Daily WhatsApp Delivery",
    title: "Wedding Countdown Posters for WhatsApp & Instagram",
    metaTitle: "Wedding Countdown Posters (5, 10 & 15 Days — Starts ₹2,499)",
    metaDescription:
      "Personalized daily wedding countdown posters crafted from real couple photos and delivered on WhatsApp in HD PNG. 5 Days (₹2,499), 10 Days (₹3,999), 15 Days (₹5,999).",
    serviceType: "Custom Wedding Countdown Poster Design",
    heroSummary:
      "Build daily celebration hype for your wedding with custom-designed countdown posters delivered straight to your WhatsApp in HD PNG format.",
    answerBox:
      "ZWIXO Wedding Countdown Poster packages are priced at ₹2,499 for 5 days, ₹3,999 for 10 days, and ₹5,999 for 15 days. Every package includes personalized daily posters in HD PNG format, 1 free revision per design, and direct daily WhatsApp delivery.",
    highlights: [
      {
        title: "Personalized Daily Themes",
        description:
          "Designed around your real couple portraits, wedding palette, names, and dates — never generic copy-paste templates.",
      },
      {
        title: "HD Quality PNG Delivery",
        description:
          "Sharp high-definition digital files formatted cleanly for WhatsApp Status, Instagram Stories, and family broadcast groups.",
      },
      {
        title: "1 Free Revision per Design",
        description:
          "Need text, date, or minor color tweaks? Every poster design includes 1 complimentary revision.",
      },
      {
        title: "Fast 24–48h Setup",
        description:
          "Quick onboarding over WhatsApp with daily scheduled delivery leading right up to your big day.",
      },
    ],
    steps: [
      {
        title: "Share Couple Photos & Wedding Dates",
        detail: "Send your favorite couple pictures, names, and wedding schedule on WhatsApp.",
      },
      {
        title: "Pick Your Countdown Length",
        detail: "Choose 5 Days (₹2,499), 10 Days (₹3,999), or 15 Days (₹5,999).",
      },
      {
        title: "Share Daily on WhatsApp & Instagram",
        detail: "Receive ready-to-post HD PNG countdown posters delivered right on time.",
      },
    ],
    priceUnit: "/ poster package",
    waText: "Hi ZWIXO, I want to inquire about Wedding Countdown Posters!",
    waCtaLabel: "Book Wedding Countdown on WhatsApp",
    beforeAfter: {
      beforeImg: "/images/beforeWedding.webp",
      afterImg: "/images/afterWedding.webp",
      beforeLabel: "Raw Photo",
      afterLabel: "Arch Poster",
      altPrefix: "ZWIXO custom wedding countdown poster transformation",
      aspectClass: "aspect-[9/16]",
      objectFit: "contain",
    },
    faqs: [
      {
        question: "How much do Wedding Countdown Posters cost?",
        answer:
          "5 Days Countdown is ₹2,499, 10 Days Countdown is ₹3,999, and 15 Days Countdown is ₹5,999. All packages include HD PNG delivery and 1 revision per design.",
      },
      {
        question: "How early should I book before the wedding?",
        answer:
          "Setup takes 24 hours for 5-day and 10-day packages, and 48 hours for the 15-day package — ideally message on WhatsApp a few days before Day 1 of your countdown.",
      },
      {
        question: "Are my couple photos kept private?",
        answer:
          "Yes, all client photos remain strictly confidential unless you give explicit written permission to showcase them.",
      },
    ],
    relatedGuides: [
      {
        slug: "wedding-countdown-poster-ideas-checklist",
        title: "Wedding Countdown Poster Checklist: 5, 10 & 15-Day Planning Guide",
      },
    ],
  },
  {
    slug: "baby-milestone-cards",
    path: "/services/baby-milestone-cards",
    groupId: "baby-cards",
    badge: "Real Baby Photos • Not Templates",
    title: "Custom Baby Milestone Cards (3, 6 & 12 Card Packs)",
    metaTitle: "Baby Milestone Cards Online India (Starts ₹1,299)",
    metaDescription:
      "Personalized monthly baby milestone cards crafted from your real baby photos — not automated app templates. 3 Cards (₹1,299), 6 Cards (₹1,999), 12 Cards (₹2,999). 24–48h WhatsApp delivery.",
    serviceType: "Custom Baby Milestone Card Design",
    heroSummary:
      "Capture every monthly smile, first step, and celebration with studio-crafted milestone keepsake cards made from your baby's real photographs.",
    answerBox:
      "ZWIXO Baby Milestone Card packs cost ₹1,299 for 3 unique cards, ₹1,999 for 6 unique cards, and ₹2,999 for 12 unique cards. Every card is custom-designed from real baby photos (not automated templates) and delivered as print-ready HD files over WhatsApp within 24–48 hours.",
    highlights: [
      {
        title: "Real Baby Photos, Not App Templates",
        description:
          "Every milestone card is hand-composed around your actual baby portrait for a warm, keepsake-worthy look.",
      },
      {
        title: "Print-Ready HD Files",
        description:
          "Delivered in sharp HD digital resolution ready to share with family on WhatsApp or print for your baby album.",
      },
      {
        title: "Strict Family Privacy",
        description:
          "Baby photographs are 100% confidential and never featured publicly without written parental consent.",
      },
      {
        title: "24–48 Hour Delivery",
        description:
          "Fast WhatsApp turnaround so you can post monthly milestones right on schedule.",
      },
    ],
    steps: [
      {
        title: "Choose Your Pack on WhatsApp",
        detail: "Pick 3 Cards (₹1,299), 6 Cards (₹1,999), or 12 Cards (₹2,999).",
      },
      {
        title: "Share Baby Photos & Milestone Details",
        detail: "Send photos, baby's name, month/date, and favorite colors or themes.",
      },
      {
        title: "Receive Print-Ready HD Cards",
        detail: "Get crisp keepsake files delivered on WhatsApp in 24–48 hours.",
      },
    ],
    priceUnit: "/ card pack",
    waText: "Hi ZWIXO, I want to order Baby Milestone Cards!",
    waCtaLabel: "Order Baby Cards on WhatsApp",
    beforeAfter: {
      beforeImg: "/images/beforeBaby.webp",
      afterImg: "/images/afterBaby.webp",
      beforeLabel: "Raw Photo",
      afterLabel: "Milestone",
      altPrefix: "ZWIXO custom baby milestone card design example",
      aspectClass: "aspect-[9/16]",
      objectFit: "contain",
    },
    faqs: [
      {
        question: "What are the prices for Baby Milestone Cards?",
        answer:
          "3 Cards Pack is ₹1,299 (24-hour delivery), 6 Cards Pack is ₹1,999 (24–48 hour delivery), and 12 Cards Pack is ₹2,999 (48-hour priority delivery).",
      },
      {
        question: "Are baby photos kept safe and private?",
        answer:
          "100% confidential. ZWIXO never posts or shares baby pictures publicly without explicit written consent from parents.",
      },
      {
        question: "Can I print these milestone cards later?",
        answer:
          "Yes, all baby milestone cards are delivered as print-ready HD digital files.",
      },
    ],
    relatedGuides: [
      {
        slug: "photo-restoration-price-and-tips-india",
        title: "Old Photo Restoration in India: Pricing, Tips & Best Scan Quality",
      },
    ],
  },
  {
    slug: "forever-moments-club",
    path: "/forever-moments-club",
    groupId: "forever-club",
    badge: "Annual VIP Pass • 365 Days Validity",
    title: "Forever Moments Club — Annual Family Occasion Poster Pass",
    metaTitle: "Forever Moments Club VIP Pass (Starts ₹249/Year)",
    metaDescription:
      "Join ZWIXO Forever Moments Club from ₹249/year. Get 5 to 25 custom occasion poster credits (birthdays, anniversaries, festivals, tributes) plus 5%–15% OFF studio services.",
    serviceType: "Annual Occasion Poster Membership",
    heroSummary:
      "One annual pass for every birthday, anniversary, engagement, housewarming, visa wish, festival, and tribute poster — delivered on WhatsApp in 24 hours.",
    answerBox:
      "Forever Moments Club offers three annual VIP passes: Silver Pass (₹249/yr — 5 poster credits, 5% studio OFF), Gold Family Pass (₹499/yr — 12 poster credits, 10% studio OFF), and Obsidian VIP Pass (₹999/yr — 25 poster credits, 15% studio OFF). All passes stay valid for 365 days.",
    highlights: [
      {
        title: "5 to 25 Occasion Poster Credits",
        description:
          "Redeem credits for birthdays, anniversaries, engagements, baby welcomes, Griha Pravesh, visa wishes, graduations, retirements, and tributes.",
      },
      {
        title: "5% to 15% Off Studio Services",
        description:
          "Members unlock automatic year-round discounts on paid services like Photo Restoration and Wedding Countdowns.",
      },
      {
        title: "Full HD 9:16 Story Format",
        description:
          "1 credit equals 1 Full HD mobile/story poster sized cleanly for WhatsApp Status and Instagram Stories.",
      },
      {
        title: "365 Days Validity & Priority Support",
        description:
          "24h Express Delivery (and under 12h VIP priority turnaround on the Obsidian Pass) with just 24h advance notice.",
      },
    ],
    steps: [
      {
        title: "Select Silver, Gold, or Obsidian",
        detail: "Message ZWIXO on WhatsApp to activate your 365-day family pass.",
      },
      {
        title: "Send Occasion Details 24h Ahead",
        detail: "Whenever a family occasion arrives, drop the photo and message on WhatsApp.",
      },
      {
        title: "Share Custom HD Poster",
        detail: "Receive a polished 9:16 HD celebration or tribute poster ready to post.",
      },
    ],
    priceUnit: "/ year",
    waText: "Hi ZWIXO, I want to join the Forever Moments Club annual pass!",
    waCtaLabel: "Join Forever Club on WhatsApp",
    faqs: [
      {
        question: "What occasions are covered under Forever Moments Club?",
        answer:
          "Credits cover Birthday Wishes, Wedding Anniversaries, Engagements, Baby Welcome & Showers, Griha Pravesh, Visa & Going Abroad, Exam & Convocation, Retirement & Farewell, Shradhanjali & Tributes, and Punyatithi Remembrance.",
      },
      {
        question: "How long is the pass valid?",
        answer: "Every pass (Silver ₹249, Gold ₹499, Obsidian ₹999) is valid for 365 days from activation.",
      },
      {
        question: "Do members get discounts on other ZWIXO services?",
        answer:
          "Yes — Silver gets 5% OFF, Gold gets 10% OFF, and Obsidian VIP gets 15% OFF on paid studio services.",
      },
    ],
    relatedGuides: [
      {
        slug: "wedding-countdown-poster-ideas-checklist",
        title: "Wedding Countdown Poster Checklist: 5, 10 & 15-Day Planning Guide",
      },
    ],
  },
];

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedDate: string;
  readingTime: string;
  category: string;
  directAnswer: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: FAQItem[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "business-marketing-posters-gujarat-guide",
    title: "Business Marketing Poster Packages in Gujarat: Cost & What to Check",
    metaTitle: "Business Marketing Poster Cost in Gujarat (2027 Guide)",
    metaDescription:
      "Compare business marketing poster prices in Ahmedabad & Gujarat (₹1,200–₹18,000/month market range vs ZWIXO from ~₹104/poster + Free AI Videos). Know what is included.",
    publishedDate: "2026-12-31",
    readingTime: "4 min read",
    category: "Business Marketing",
    directAnswer:
      "In Gujarat, hiring designers for 8 social media business posters per month typically costs between ₹1,200 and ₹18,000 per month (with AI videos usually charged extra). ZWIXO offers a 100% digital soft-copy alternative starting at ₹2,999 for 3 months (24 posters + 1 Free AI Video) down to ₹9,999 for 12 months (~₹104/poster + 3 Free AI Videos).",
    relatedServicePath: "/services/business-marketing",
    relatedServiceLabel: "View Business Marketing Packages",
    sections: [
      {
        heading: "1. Why Local Businesses Need Consistent Brand Themes",
        paragraphs: [
          "Customers scrolling WhatsApp Status and Instagram notice consistency within seconds. Random colors and mismatched fonts weaken recall — while a unified custom theme tied to your logo and brand info builds immediate recognition.",
        ],
        bullets: [
          "Use consistent typography, logo placement, and contact details on every post.",
          "Order posters in both 4:5 (Instagram feed) and 9:16 (WhatsApp Status & Reels/Stories) sizes.",
          "Pair static offer posters with short AI motion videos to stand out in crowded feeds.",
        ],
      },
      {
        heading: "2. ZWIXO Package Breakdown (Transparent INR Pricing)",
        paragraphs: [
          "Every ZWIXO Business Marketing plan includes 8 custom soft-copy posters per month, 24 Hours Express Delivery, and bonus AI Videos:",
        ],
        bullets: [
          "3 Months Package: ₹2,999 — 24 posters + 1 Free AI Video (~₹125 per poster).",
          "6 Months Package: ₹5,499 — 48 posters + 2 Free AI Videos (~₹115 per poster).",
          "12 Months Package (Best Value): ₹9,999 — 96 posters + 3 Free AI Videos (~₹104 per poster).",
        ],
      },
      {
        heading: "3. Important Scope Check Before You Order",
        paragraphs: [
          "Always confirm whether a quote covers digital-only or print files so there are no surprises later.",
          "ZWIXO Business Marketing is strictly a 100% digital soft-copy service built for WhatsApp and Instagram. Print, flex banners, and editable master/source files are not included.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the effective cost per poster with ZWIXO?",
        answer:
          "Approx. ₹125/poster on the 3-month plan (₹2,999), ₹115/poster on the 6-month plan (₹5,499), and ₹104/poster on the 12-month plan (₹9,999), plus Free AI Videos.",
      },
      {
        question: "Can I see a demo before paying?",
        answer:
          "Yes, you can message ZWIXO on WhatsApp (+91 8320870517) to request a Free Demo matched to your business info and logo.",
      },
    ],
  },
  {
    slug: "photo-restoration-price-and-tips-india",
    title: "Old Photo Restoration in India: Pricing, Tips & Best Scan Quality",
    metaTitle: "Old Photo Restoration Price & Scanning Tips in India",
    metaDescription:
      "Learn how much old photo restoration costs in India (ZWIXO: ₹499 to ₹999 + Free AI Memory Video) and how to capture glare-free phone photos of torn or faded prints.",
    publishedDate: "2026-12-31",
    readingTime: "3 min read",
    category: "Photo Restoration",
    directAnswer:
      "Professional old photo restoration at ZWIXO in Ahmedabad costs ₹499 for mild damage (Standard), ₹699 for heavy scratches/tears (Premium), and ₹999 for complete reconstruction and coloring (Heavy). Every restoration includes a complimentary AI Animated Memory Video delivered on WhatsApp.",
    relatedServicePath: "/services/photo-restoration",
    relatedServiceLabel: "View Photo Restoration Packages",
    sections: [
      {
        heading: "1. How to Send the Best Input Photo from Your Phone",
        paragraphs: [
          "You do not need a flatbed scanner to get great restoration results — a quick phone photo works well if you avoid glare and blur.",
        ],
        bullets: [
          "Place the printed photo near indirect daylight (avoid direct flash or overhead tubelight glare).",
          "Hold your phone straight above the print so edges do not skew.",
          "Tap to focus directly on faces before shooting, and send as a Document on WhatsApp when possible.",
        ],
      },
      {
        heading: "2. Which Restoration Tier Fits Your Photo?",
        paragraphs: [
          "Choosing the right tier helps you pay only for the work your print actually needs:",
        ],
        bullets: [
          "Standard Restore (₹499): mild dust, light scratches, fading, and contrast/color enhancement.",
          "Premium Restore (₹699): heavy scratches or tears plus skin texture and facial detail restoration.",
          "Heavy Restore (₹999): missing sections, complete face/element reconstruction, and advanced manual coloring.",
        ],
      },
      {
        heading: "3. Privacy & Free AI Video Bonus",
        paragraphs: [
          "Every tier includes 1 free revision and a 100% Free AI Animated Memory Video in HD MP4. All personal family photos remain strictly confidential and are never published without written consent.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does photo restoration take?",
        answer:
          "Standard and Premium restorations take 24 hours; Heavy Restore takes 24 to 48 hours over WhatsApp.",
      },
      {
        question: "Do I have to create an account or install an app?",
        answer:
          "No. Orders are placed and delivered directly via WhatsApp at +91 8320870517.",
      },
    ],
  },
  {
    slug: "wedding-countdown-poster-ideas-checklist",
    title: "Wedding Countdown Poster Checklist: 5, 10 & 15-Day Planning Guide",
    metaTitle: "Wedding Countdown Poster Planning Guide (5, 10 & 15 Days)",
    metaDescription:
      "Plan unforgettable daily wedding countdown posters for WhatsApp & Instagram. Compare 5-day (₹2,499), 10-day (₹3,999), and 15-day (₹5,999) packages and photo tips.",
    publishedDate: "2026-12-31",
    readingTime: "3 min read",
    category: "Celebration Designs",
    directAnswer:
      "A 5-day countdown (₹2,499) is ideal for intimate celebrations, a 10-day countdown (₹3,999) works best for full Indian wedding excitement across family WhatsApp groups, and a 15-day countdown (₹5,999) builds peak hype leading into pre-wedding functions.",
    relatedServicePath: "/services/wedding-countdown-posters",
    relatedServiceLabel: "View Wedding Countdown Packages",
    sections: [
      {
        heading: "1. Picking the Right Countdown Duration",
        paragraphs: [
          "Daily posters keep guests checking your WhatsApp Status and Instagram Stories without feeling spammy when each day highlights a fresh photo and milestone.",
        ],
        bullets: [
          "5 Days (₹2,499): crisp final-week hype with 24h setup.",
          "10 Days (₹3,999): most popular balance covering Haldi, Sangeet, Mehendi, and Wedding Day cues.",
          "15 Days (₹5,999): extended celebration storytelling with 48h priority setup.",
        ],
      },
      {
        heading: "2. Photos to Prepare Before Ordering",
        paragraphs: [
          "Send original high-resolution couple photos (avoid heavily compressed screenshots), confirm exact spelling of bride/groom names and family dates, and mention your wedding outfit or venue color palette so designs match naturally.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are revisions included in wedding countdown packages?",
        answer: "Yes, every package includes 1 free revision per design.",
      },
      {
        question: "What format are the posters delivered in?",
        answer: "HD Quality PNG files delivered daily directly on WhatsApp.",
      },
    ],
  },
];

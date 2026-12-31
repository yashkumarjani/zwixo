// FILE: lib/constants.ts
import type { ShowcaseExample, ServicePricingGroup, Testimonial } from "../types";

export const NAV_ITEMS = ["services", "showcase", "pricing", "testimonials"] as const;

export const WHATSAPP_NUMBER_DISPLAY = "8320870517";
export const BUSINESS_MARKETING_DEMO_WA_TEXT =
  "Hi ZWIXO, mujhe apne business ke liye Business Marketing ka FREE DEMO dekhna hai.";
export const BUSINESS_MARKETING_CTA_LABEL = "Get Free DEMO on WhatsApp";
export const BUSINESS_MARKETING_NOTE =
  "Print, flex banners, and editable master files are not included.";

export const SHOWCASE_ITEMS: ShowcaseExample[] = [
  {
    title: "Restored photos",
    beforeImg: "/images/beforeRestore.webp",
    afterImg: "/images/afterRestore.webp",
    beforeLabel: "Original",
    afterLabel: "Restored"
  },
  {
    title: "Celebration posters",
    beforeImg: "/images/beforeWedding.webp",
    afterImg: "/images/afterWedding.webp",
    beforeLabel: "Raw Photo",
    afterLabel: "Arch Poster"
  },
  {
    title: "Milestone cards",
    beforeImg: "/images/beforeBaby.webp",
    afterImg: "/images/afterBaby.webp",
    beforeLabel: "Raw Photo",
    afterLabel: "Milestone"
  },
  {
    title: "Business Marketing",
    beforeImg: "/images/beforeProductV5.webp",
    afterImg: "/images/afterProductV5.webp",
    beforeLabel: "Raw Phone Photo",
    afterLabel: "Brand Poster"
  }
];

export const PRICING_GROUPS: ServicePricingGroup[] = [
  {
    id: "forever-club",
    label: "Forever Club",
    emoji: "👑",
    tiers: [
      {
        name: "Silver Pass",
        price: "₹249",
        badge: "Entry Pass",
        passType: "silver",
        savingsText: "Save ₹500+ vs single orders",
        features: [
          "5 Free Occasion Poster Credits",
          "5% OFF on all paid studio services",
          "Birthdays, Anniversaries & Festivals",
          "Full HD WhatsApp & Story (9:16)",
          "⚡ 24h Express Delivery"
        ]
      },
      {
        name: "Gold Family Pass",
        price: "₹499",
        isPopular: true,
        badge: "Most Loved Pass",
        passType: "gold",
        savingsText: "Save ₹1,450+ vs single orders",
        features: [
          "12 Free Occasion Poster Credits",
          "10% OFF on all paid studio services",
          "All Personal & Family Occasions",
          "Priority WhatsApp Support Line",
          "⚡ 24h Express Priority Delivery"
        ]
      },
      {
        name: "Obsidian VIP Pass",
        price: "₹999",
        badge: "Executive VIP",
        passType: "obsidian",
        savingsText: "Save ₹2,750+ vs single orders",
        features: [
          "25 Free Occasion Poster Credits",
          "15% OFF on all paid studio services",
          "All Family Occasions & Tributes",
          "VIP Priority Turnaround (<12h)",
          "Dedicated 1-on-1 Designer Support"
        ]
      }
    ]
  },
  {
    id: "wedding-posters",
    label: "Wedding Countdown",
    emoji: "💑",
    tiers: [
      {
        name: "5 Days Countdown",
        price: "₹2,499",
        features: [
          "5 Personalized daily posters",
          "HD Quality PNG delivery",
          "1 Revision per design",
          "⚡ Daily WhatsApp Delivery (24h Setup)"
        ]
      },
      {
        name: "10 Days Countdown",
        price: "₹3,999",
        isPopular: true,
        features: [
          "10 Personalized daily posters",
          "HD Quality PNG delivery",
          "1 Revision per design",
          "⚡ Daily WhatsApp Delivery (24h Setup)"
        ]
      },
      {
        name: "15 Days Countdown",
        price: "₹5,999",
        features: [
          "15 Personalized daily posters",
          "HD Quality PNG delivery",
          "1 Revision per design",
          "⚡ Daily WhatsApp Delivery (48h Priority Setup)"
        ]
      }
    ]
  },
  {
    id: "baby-cards",
    label: "Baby Milestones",
    emoji: "👶",
    tiers: [
      {
        name: "3 Cards Pack",
        price: "₹1,299",
        features: [
          "3 Unique milestone designs",
          "Real baby photos (not templates)",
          "⚡ 24-Hour Express Delivery",
          "Print-ready HD files"
        ]
      },
      {
        name: "6 Cards Pack",
        price: "₹1,999",
        isPopular: true,
        features: [
          "6 Unique milestone designs",
          "Real baby photos (not templates)",
          "⚡ 24 to 48 Hours Delivery",
          "Print-ready HD files"
        ]
      },
      {
        name: "12 Cards Pack",
        price: "₹2,999",
        features: [
          "12 Unique milestone designs",
          "Real baby photos (not templates)",
          "⚡ 48-Hour Priority Delivery",
          "Print-ready HD files"
        ]
      }
    ]
  },
  {
    id: "photo-restoration",
    label: "Photo Restoration",
    emoji: "🖼",
    tiers: [
      {
        name: "Standard Restore",
        price: "₹499",
        features: [
          "🎁 FREE AI Memory Video Gift",
          "Mild scratch & dust removal",
          "Color enhancement & contrast",
          "⚡ 24-Hour Express Delivery",
          "HD digital delivery"
        ]
      },
      {
        name: "Premium Restore",
        price: "₹699",
        isPopular: true,
        features: [
          "🎁 FREE AI Memory Video Gift",
          "Heavy scratch & tear repair",
          "Skin texture & face detail restoration",
          "⚡ 24-Hour Express Delivery",
          "HD digital delivery"
        ]
      },
      {
        name: "Heavy Restore",
        price: "₹999",
        features: [
          "🎁 FREE AI Memory Video Gift",
          "Complete face/element reconstruction",
          "Advanced manual coloring",
          "⚡ 24 to 48 Hours Express Delivery",
          "HD digital delivery"
        ]
      }
    ]
  },
  {
    id: "business-marketing",
    label: "Business Marketing",
    emoji: "🛍️",
    tiers: [
      {
        name: "3 Months Package",
        price: "₹2,999",
        subLabel: "8 soft-copy posters per month • Custom brand theme",
        savingsText: "Approx. ₹125 per poster",
        features: [
          "24 Total Soft-Copy Posters (8 posters per month)",
          "🎁 1 Free AI Video",
          "⚡ 24 Hours Express Delivery",
          "Custom Theme (business info & logo)",
          "Digital Soft-Copy Files (4:5 / 9:16 for WhatsApp & Instagram)"
        ],
        note: BUSINESS_MARKETING_NOTE,
        ctaLabel: BUSINESS_MARKETING_CTA_LABEL,
        ctaSubLabel: `WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}`,
        waMessage: BUSINESS_MARKETING_DEMO_WA_TEXT
      },
      {
        name: "6 Months Package",
        price: "₹5,499",
        subLabel: "8 soft-copy posters per month • Custom brand theme",
        savingsText: "Approx. ₹115 per poster",
        features: [
          "48 Total Soft-Copy Posters (8 posters per month)",
          "🎁 2 Free AI Videos",
          "⚡ 24 Hours Express Delivery",
          "Custom Theme (business info & logo)",
          "Digital Soft-Copy Files (4:5 / 9:16 for WhatsApp & Instagram)"
        ],
        note: BUSINESS_MARKETING_NOTE,
        ctaLabel: BUSINESS_MARKETING_CTA_LABEL,
        ctaSubLabel: `WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}`,
        waMessage: BUSINESS_MARKETING_DEMO_WA_TEXT
      },
      {
        name: "12 Months Package",
        price: "₹9,999",
        isPopular: true,
        badge: "Best Value",
        subLabel: "8 soft-copy posters per month • Custom brand theme",
        savingsText: "Approx. ₹104 per poster",
        features: [
          "96 Total Soft-Copy Posters (8 posters per month)",
          "🎁 3 Free AI Videos",
          "⚡ 24 Hours Express Delivery",
          "Custom Theme (business info & logo)",
          "Digital Soft-Copy Files (4:5 / 9:16 for WhatsApp & Instagram)"
        ],
        note: BUSINESS_MARKETING_NOTE,
        ctaLabel: BUSINESS_MARKETING_CTA_LABEL,
        ctaSubLabel: `WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}`,
        waMessage: BUSINESS_MARKETING_DEMO_WA_TEXT
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The wedding countdown posters were absolutely magical! Built so much hype.",
    author: "Priya S.",
    location: "Pune",
  },
  {
    quote: "My mom cried seeing her old childhood photo restored. Thank you Zwixo.",
    author: "Rahul M.",
    location: "Surat",
  },
  {
    quote: "Baby milestone cards were so stunning, better than any automated app templates!",
    author: "Sneha P.",
    location: "Ahmedabad",
  },
  {
    quote: "ZWIXO created Full HD marketing posters & AI video reel ads for my food brand. Sales jumped 3X!",
    author: "Vikram R.",
    location: "Ahmedabad",
  },
  {
    quote: "Got my parents anniversary portrait restored. Superb quality and quick delivery!",
    author: "Ankit V.",
    location: "Vadodara",
  },
  {
    quote: "Amazing manual coloring on our old family portrait. It feels alive again.",
    author: "Meera K.",
    location: "Ahmedabad",
  },
  {
    quote: "Every day we received a new countdown poster on WhatsApp. The print quality is top notch.",
    author: "Rohan D.",
    location: "Mumbai",
  },
  {
    quote: "Extremely professional restoration. The cracks are gone and face details are crystal clear.",
    author: "Deepa J.",
    location: "Ahmedabad",
  },
  {
    quote: "Quick WhatsApp support, clear pricing, and no AI distortion. Meticulous hand-crafted work.",
    author: "Siddharth S.",
    location: "Bangalore",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How do I send my details for Photo Restoration or Business Marketing?",
    answer: "Simply click any WhatsApp button on our website! Attach your raw photo — or share your business info and logo for a custom brand theme — directly in the WhatsApp chat. No complex sign-up or app downloads required — Gautami will respond within minutes."
  },
  {
    question: "Will my personal family photos and business designs stay private?",
    answer: "100% Confidential & Secure. Your personal family photographs, baby pictures, and business branding assets are strictly private. We never publish or feature customer photos without your explicit written consent."
  },
  {
    question: "Are the AI Videos really 100% FREE?",
    answer: "Yes! Every Photo Restoration order includes a 100% FREE AI Animated Memory Video bonus gift. Similarly, Business Marketing packages include Free AI Videos: 1 Free AI Video with 3 Months Package, 2 Free AI Videos with 6 Months Package, and 3 Free AI Videos with 12 Months Package."
  },
  {
    question: "What file format will I receive? Are print or editable master files included?",
    answer: "Business Marketing is a 100% digital soft-copy service — you receive ready-to-post digital soft-copy files in 4:5 and 9:16 formats for WhatsApp and Instagram, plus MP4 AI Videos delivered directly over WhatsApp. Print, flex banners, and editable master/source files are NOT included. (Other services like Photo Restoration continue to be delivered in high-resolution digital formats.)"
  },
  {
    question: "What if I need modifications or changes after delivery?",
    answer: "Every design package includes 1 FREE revision! If you need any tweaks to color correction, detail restoration, or poster text, Gautami will refine it for you within 4-6 hours."
  }
];

export interface ServicesData {
  id: string;
  iconName: "sparkles" | "heart" | "baby" | "bag";
  tagBadge: string;
  title: string;
  description: string;
  benefit: string;
  waText: string;
  ctaLabel?: string;
  gridClass: string;
}

export const SERVICES: ServicesData[] = [
  {
    id: "photo-restoration",
    iconName: "sparkles",
    tagBadge: "🎁 FREE AI Memory Video",
    title: "Photo Restoration & Memory Video",
    description: "Breathe new life into torn, faded, or damaged family photographs. Every restoration includes a 100% FREE AI Animated Memory Video.",
    benefit: "Turn cracked scans into living animated memories.",
    waText: "Hi ZWIXO, I want to restore a photo and get the FREE AI Memory Video!",
    gridClass: "bento-area-a",
  },
  {
    id: "wedding-posters",
    iconName: "heart",
    tagBadge: "💖 Celebration Hype",
    title: "Wedding Countdown Posters",
    description: "Transform raw couple portraits into elegant, customized countdown posters delivered daily on WhatsApp to build wedding excitement.",
    benefit: "Build social hype for your big wedding day.",
    waText: "Hi ZWIXO, I want to inquire about Wedding Countdown Posters!",
    gridClass: "bento-area-b",
  },
  {
    id: "baby-cards",
    iconName: "baby",
    tagBadge: "👶 Milestone Keepsakes",
    title: "Baby Milestone Cards",
    description: "Document every adorable first smile, roll, and step with bespoke milestone cards featuring your real baby photos.",
    benefit: "Preserve childhood's most precious milestones.",
    waText: "Hi ZWIXO, I want to order Baby Milestone Cards!",
    gridClass: "bento-area-c",
  },
  {
    id: "business-marketing",
    iconName: "bag",
    tagBadge: "🎁 Free AI Videos",
    title: "Business Marketing",
    description: "Custom Brand Posters & AI Videos for Local Businesses. Every poster follows a custom theme matched to your business info and logo for consistent branding. 100% digital soft-copy service (8 posters per month).",
    benefit: "Brand consistency • 24 Hours Express Delivery",
    waText: BUSINESS_MARKETING_DEMO_WA_TEXT,
    ctaLabel: "Get Free DEMO",
    gridClass: "bento-area-d",
  }
];

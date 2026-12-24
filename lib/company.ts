import type { CompanyPage } from "../types";
const company: Record<string, CompanyPage> = {
  "about-stanley": {
    title: "About Stanley 1913",
    intro:
      "From a steel vacuum bottle to a daily companion for the trail, the commute and the kitchen.",
    hero: true,
    sections: [
      [
        "Since 1913",
        "William Stanley Jr. paired vacuum insulation with a steel bottle. That original idea still shapes a collection built around keeping drinks hot or cold on the move.",
        "Explore classic bottles",
        "/collections/classic-series",
      ],
      [
        "Designed for repeat use",
        "From replacement lids to take-back programs, the story of a bottle continues long after its first refill.",
        "Our sustainability approach",
        "/pages/sustainability",
      ],
      [
        "Community",
        "Discover the people and projects behind the Stanley 1913 Creators Fund.",
        "Meet the fund",
        "/pages/stanley-1913-creators-fund",
      ],
    ],
  },
  newsroom: {
    title: "Newsroom",
    intro: "Product launches, collaborations and stories from Stanley 1913.",
    feed: "stanley-1913-newsroom",
    sections: [],
  },
  blog: {
    title: "Stanley 1913 Blogs",
    intro: "Ideas for your daily routine and your next trip outdoors.",
    feed: "stanley-1913-reads",
    sections: [],
  },
  "current-openings": {
    title: "Careers",
    intro:
      "Explore the teams behind the products, from industrial design to retail.",
    hero: true,
    sections: [
      [
        "Current openings",
        "There are no open positions in this local preview. Applications and résumés are not collected.",
      ],
      [
        "Life at Stanley 1913",
        "Get to know the brand through its history and community programs.",
        "About Stanley 1913",
        "/pages/about-stanley",
      ],
    ],
  },
  "stanley-1913-creators-fund": {
    title: "Stanley 1913 Creators Fund",
    hero: true,
    intro:
      "Meet community organizations working on health, opportunity and access to the outdoors.",
    sections: [
      [
        "Community partners",
        "Browse projects and stories from the fund’s partner organizations.",
        "Explore partner stories",
        "/blogs/stanley-creators-fund-2",
      ],
      [
        "How the fund works",
        "Explore the program focus and review a sample project checklist.",
        "Program guidelines",
        "/pages/stanley-creators-fund-program-guidelines",
      ],
    ],
  },
  "stanley-creators-fund-program-guidelines": {
    title: "Creators Fund program guidelines",
    intro:
      "A planning checklist for a community project in this classroom preview.",
    sections: [
      [
        "Community need",
        "Describe the community and the barriers your project addresses.",
      ],
      [
        "Project plan",
        "Identify partners, activities, a timeline and a way to measure results.",
      ],
      [
        "Applications",
        "This demo does not accept funding requests.",
        "Back to the fund",
        "/pages/stanley-1913-creators-fund",
      ],
    ],
  },
  sustainability: {
    title: "Sustainability at Stanley 1913",
    hero: true,
    intro:
      "Make a bottle part of the routine. Refill it, care for it and replace the parts that wear out.",
    sections: [
      [
        "Keep it in use",
        "A new lid or straw can extend the life of a favorite tumbler. Check the product size before choosing a part.",
        "Find accessories",
        "/collections/accessories",
      ],
      [
        "Materials",
        "Read product details for information on recycled steel, construction and care.",
        "Shop recycled stainless steel",
        "/collections/recycled-stainless-steel",
      ],
      [
        "At the end of its life",
        "Explore what happens when a well-used piece is ready to retire.",
        "Take Back Program",
        "/pages/take-back-program",
      ],
    ],
  },
  "take-back-program": {
    title: "Take Back Program",
    hero: true,
    intro: "Explore a second life for well-used drinkware.",
    sections: [
      [
        "01  Check your product",
        "Choose a product type below to preview the next steps.",
      ],
      [
        "02  Prepare it",
        "Empty and clean your drinkware. Keep the lid and any useful accessories separate.",
      ],
      [
        "03  Review your options",
        "This demonstration does not create a shipping label. Do not mail any items.",
        "Frequently asked questions",
        "/pages/take-back-faq",
      ],
    ],
  },
  "take-back-faq": {
    title: "Take Back FAQ",
    intro: "Before retiring your bottle",
    sections: [
      [
        "Can I keep my lid?",
        "Set reusable parts aside and check whether they fit another bottle.",
      ],
      [
        "Can I request a label?",
        "This preview does not support physical shipments.",
        "Back to the program",
        "/pages/take-back-program",
      ],
    ],
  },
  "affiliate-program": {
    title: "Affiliate Program",
    hero: true,
    intro: "Build a collection of products to share with your audience.",
    sections: [
      [
        "Choose your channel",
        "Explore the kinds of products that suit your website, newsletter or social page.",
      ],
      [
        "Find a product",
        "Open a product and choose a color. The address updates with your selection.",
        "Explore bestsellers",
        "/collections/stanley-top-sellers",
      ],
      [
        "Preview only",
        "This classroom store does not enroll affiliates or track commissions.",
      ],
    ],
  },
  "stanley-1913-club": {
    title: "Stanley 1913 Club",
    hero: true,
    intro: "Discover member features and keep your favorite designs together.",
    sections: [
      [
        "Member profile",
        "Manage contact details and saved delivery addresses.",
        "My account",
        "/account",
      ],
      [
        "Keep your favorites",
        "Save a design with the heart on a product card and return to your selections.",
        "View favorites",
        "/account/favorites",
      ],
      [
        "Member rewards",
        "The demo does not issue real points or vouchers.",
        "View rewards",
        "/pages/rewards",
      ],
    ],
  },
  rewards: {
    title: "Member rewards",
    intro: "Explore membership in the classroom store.",
    sections: [
      [
        "Your purchases",
        "Find your previous demo purchases in your account. No real rewards are issued.",
        "View orders",
        "/account/orders",
      ],
      [
        "Your membership",
        "Explore the account features available here.",
        "Stanley 1913 Club",
        "/pages/stanley-1913-club",
      ],
    ],
  },
  "site-map": {
    title: "Site Map",
    intro: "Find a collection, your account or an information page.",
    sections: [],
  },
  faq: {
    title: "Frequently Asked Questions",
    intro: "Get help with shopping, delivery and your account.",
    sections: [
      [
        "How do I use a discount code?",
        "Enter STANLEY20 in the order summary and select Apply to test the demo discount.",
      ],
      [
        "Can I personalize a tumbler?",
        "Use Customize to choose a color, add text and preview the placement before adding it to your cart.",
        "Open Customize",
        "/customize/adventure-quencher-travel-tumbler-30-oz",
      ],
      [
        "Where are my orders?",
        "Sign in with your test account and enter the order number from your confirmation.",
        "Track my order",
        "/pages/order-tracking",
      ],
      [
        "How do I start a return?",
        "This store simulates purchases. No parcel needs to be returned.",
        "Returns and exchanges",
        "/returns",
      ],
      [
        "Where can I find stores?",
        "Search the sample directory by city, state or ZIP code.",
        "Find a retail store",
        "/pages/store-locator",
      ],
    ],
  },
  contact: {
    title: "Contact Us",
    intro:
      "Choose a topic to prepare a local support request. Only use fictional details.",
    sections: [
      [
        "Order questions",
        "Find the reference on your order details page.",
        "View orders",
        "/account/orders",
      ],
      [
        "Product help",
        "Find care information and common answers.",
        "Read FAQs",
        "/pages/faq",
      ],
    ],
  },
  "contact-help-support": {
    title: "Help and Support",
    intro: "Find the right place to start.",
    sections: [
      [
        "Shopping and payment",
        "Review frequently asked questions.",
        "Browse FAQ",
        "/pages/faq",
      ],
      [
        "Returns and exchanges",
        "See the return process for demo orders.",
        "Returns",
        "/returns",
      ],
      [
        "Product care",
        "Choose the right help topic for your product.",
        "Warranty support",
        "/pages/contact-warranty",
      ],
      [
        "Still need help?",
        "Prepare a demo support request.",
        "Contact us",
        "/pages/contact",
      ],
    ],
  },
  "contact-warranty": {
    title: "Warranty support",
    intro: "Select a product family.",
    sections: [
      [
        "Drinkware",
        "Bottles, tumblers and mugs.",
        "Stainless steel",
        "/pages/product-warranty",
      ],
      [
        "Soft goods",
        "Backpacks, totes and soft coolers.",
        "Soft goods",
        "/pages/soft-goods-product-warranty",
      ],
    ],
  },
  "product-warranty": {
    title: "Stainless-Steel Warranty",
    intro: "Product support for vacuum-insulated drinkware in this demo.",
    sections: [
      [
        "Identify your bottle",
        "Check the product name, size and finish on your order.",
      ],
      [
        "Describe the issue",
        "Note which part is affected, including the lid, handle or body. No claim is filed here.",
        "Get support",
        "/pages/contact",
      ],
    ],
  },
  "soft-goods-product-warranty": {
    title: "Soft Goods Warranty",
    intro: "Support for soft coolers, totes and bags in this demo.",
    sections: [
      ["Find the model", "Look up the item and size in your purchase history."],
      [
        "Describe the issue",
        "Identify the affected zipper, seam, lining or strap. This preview cannot process a claim.",
        "Get support",
        "/pages/contact",
      ],
    ],
  },
  "terms-of-sale": {
    title: "Terms of Sale",
    intro: "Classroom store · Simulated purchases only.",
    sections: [
      [
        "Pricing and payment",
        "The prices and discounts shown here are demonstration data. No payment is collected.",
      ],
      [
        "Delivery",
        "Shipping choices change the displayed total. No goods are sent.",
      ],
      [
        "Personalization",
        "The preview illustrates placement only. No physical item is produced.",
      ],
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    intro: "This independent educational storefront is a local demonstration.",
    sections: [
      [
        "Use of the demo",
        "Browse the catalog and test the shopping flow with sample information only.",
      ],
      [
        "Test accounts",
        "Use fictional details. A local emulator reset may clear saved data.",
        "Privacy and storage",
        "/pages/privacy-policy",
      ],
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "How this practice store uses data.",
    sections: [
      [
        "Your browser",
        "The guest cart, favorites and cookie preferences use local storage.",
      ],
      [
        "Account records",
        "The Firebase emulator holds sample addresses, orders and reviews.",
      ],
      [
        "Location",
        "The store finder uses coordinates only after permission and calculates distances in this tab. They are not saved.",
        "Your privacy choices",
        "/pages/consumer-rights-privacy-form",
      ],
    ],
  },
  "consumer-rights-privacy-form": {
    title: "Your Privacy Choices",
    intro:
      "Manage optional cookie preferences for this browser. This page does not send a request to Stanley.",
    sections: [],
  },
  "responsible-supply-chain-statement": {
    title: "Responsible Supply Chain Statement",
    intro:
      "Explore sourcing and product information in this classroom catalog.",
    sections: [
      [
        "Materials",
        "See the product specifications for material and care information.",
        "Explore sustainability",
        "/pages/sustainability",
      ],
      [
        "Scope",
        "This educational summary is not an official supplier disclosure.",
      ],
    ],
  },
  ip: {
    title: "Patent Information",
    intro: "Explore product families and their design features.",
    sections: [
      [
        "Drinkware",
        "Compare lid types, handles and insulation in the local product specifications.",
        "Browse drinkware",
        "/collections/drinkware",
      ],
      [
        "About these listings",
        "This catalog does not provide an official register of patents or ownership.",
      ],
    ],
  },
  "mobile-messaging-terms": {
    title: "Mobile Messaging Terms",
    intro: "Messaging controls are simulated.",
    sections: [
      [
        "Notifications",
        "The practice checkout does not send SMS messages or enroll numbers in a marketing service.",
        "Privacy policy",
        "/pages/privacy-policy",
      ],
    ],
  },
};
for (const [alias, key] of Object.entries({
  "since-1913": "about-stanley",
  "stanley-creators-fund": "stanley-1913-creators-fund",
  "stanley-creators-fund-info": "stanley-1913-creators-fund",
  "cookie-declaration": "consumer-rights-privacy-form",
  "stanley-club-loyalty-terms-and-conditions": "rewards",
  "take-back-terms-and-conditions": "take-back-faq",
}))
  company[alias] = company[key];
export function companyPage(path: string) {
  const key =
    path === "/blogs/careers/current-openings"
      ? "current-openings"
      : path.startsWith("/pages/")
        ? path.slice(7)
        : "";
  return Object.hasOwn(company, key) ? company[key] : undefined;
}

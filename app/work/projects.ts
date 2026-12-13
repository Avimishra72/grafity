export type WorkProject = {
  slug: string;
  name: string;
  industry: string;
  category: string;
  website: string;
  headline: string;
  overview: string;
  brief: string;
  approach: string;
  focus: string[];
  desktopPreview: string;
  previewAlt: string;
};

export const workProjects: WorkProject[] = [
  {
    slug: "temple-of-salad",
    name: "Temple Of Salad",
    industry: "Food & beverage",
    category: "Food & beverage",
    website: "https://www.templeofsalad.com/",
    headline: "Fresh, nourishing meals made for every day.",
    overview:
      "Temple Of Salad serves fresh salads, sandwiches, nourishing bowls and everyday meals, with ordering available through its online menu.",
    brief:
      "Bring the brand's fresh, nourishing positioning to the forefront and help visitors browse the menu, check delivery availability and place an order.",
    approach:
      "We paired the nourishment-led message with clear routes to menu categories and ordering. Visitors can browse dishes, check delivery availability by pincode and place orders through WhatsApp.",
    focus: ["Brand storytelling", "Menu discovery", "Online ordering", "Responsive website"],
    desktopPreview: "/assets/work/temple-of-salad-desktop.webp",
    previewAlt: "Homepage preview of Temple Of Salad's website",
  },
  {
    slug: "dampukas",
    name: "Dampuka's",
    industry: "Food & beverage",
    category: "Food & beverage",
    website: "https://www.dampukas.com/",
    headline: "A Mithila favourite, made effortless for today.",
    overview:
      "Dampuka's brings traditional makhana kheer to the everyday table with an instant mix that's ready in five minutes.",
    brief:
      "Introduce the product, its ingredients and its cultural roots quickly, while making the preparation and ordering steps clear.",
    approach:
      "We put the product and its five-minute preparation first, then built a clear story around its ingredients, benefits and Mithila origins. A direct WhatsApp order path keeps the next step easy to find.",
    focus: ["Brand storytelling", "Product UX", "Responsive website", "WhatsApp ordering"],
    desktopPreview: "/assets/work/dampukas-desktop.webp",
    previewAlt: "Homepage preview of Dampuka's website",
  },
  {
    slug: "daily",
    name: "Daily",
    industry: "Food delivery",
    category: "Food & beverage",
    website: "https://daily.wallofvox.com/",
    headline: "Your city. Your food. Your Daily.",
    overview:
      "Daily connects people with local restaurants, cafes and cloud kitchens through a food delivery app built around clear pricing and everyday rewards.",
    brief:
      "Explain the app's difference at a glance and make the path from discovering its benefits to downloading the app feel direct.",
    approach:
      "We led with the promise of no hidden platform fees, then made Daily Coins, referrals, gift cards and meal options easy to scan. The page carries that story through to the app-download calls to action.",
    focus: ["Product positioning", "UX/UI", "Responsive website", "App discovery"],
    desktopPreview: "/assets/work/daily-desktop.webp",
    previewAlt: "Homepage preview of Daily's food delivery website",
  },
  {
    slug: "wall-of-vox",
    name: "Wall of Vox",
    industry: "Social reviews",
    category: "Technology",
    website: "https://www.wallofvox.com/",
    headline: "A social space built around reviews you can trust.",
    overview:
      "Wall of Vox brings reviews and social discovery into one AI-powered platform for sharing opinions about products, services and experiences.",
    brief:
      "Make a new kind of platform easy to understand, and give visitors a simple first path into its features.",
    approach:
      "We shaped the introduction around three clear steps: register, search for a brand and get reviews. Familiar category groupings help visitors understand how discovery works without overloading the page.",
    focus: ["Product storytelling", "UX/UI", "Platform website", "Category discovery"],
    desktopPreview: "/assets/work/wall-of-vox-desktop.webp",
    previewAlt: "Homepage preview of the Wall of Vox review platform",
  },
  {
    slug: "param-finvest",
    name: "Param Finvest",
    industry: "Finance",
    category: "Finance",
    website: "https://paramfinvest.com/",
    headline: "Financial guidance, made easier to navigate.",
    overview:
      "Param Finvest offers financial advice and services spanning insurance, mutual funds and long-term wealth planning.",
    brief:
      "Bring a broad set of financial services into one clear experience that helps people understand their options and find the right next step.",
    approach:
      "We organized the content around the services people come to explore, with clear entry points for health insurance and mutual funds. Straightforward language and visible enquiry paths make the experience easier to navigate.",
    focus: ["Service architecture", "UX/UI", "Responsive website", "Enquiry journeys"],
    desktopPreview: "/assets/work/param-finvest-desktop.webp",
    previewAlt: "Homepage preview of Param Finvest's website",
  },
  {
    slug: "technico-infotech",
    name: "Technico Infotech",
    industry: "IT & networking",
    category: "Technology",
    website: "https://technicoinfotech.com/",
    headline: "One click for many technology solutions.",
    overview:
      "Technico Infotech supports homes, offices, schools and industries with networking, CCTV, security, computers and related IT services.",
    brief:
      "Make a wide range of technical services and products easier to browse for customers with different needs.",
    approach:
      "We grouped the offer into clear solution and product categories, then used concise descriptions to help visitors find relevant services, equipment and support without wading through technical clutter.",
    focus: ["Information architecture", "Product catalogue", "UX/UI", "Responsive website"],
    desktopPreview: "/assets/work/technico-infotech-cover.webp",
    previewAlt:
      "Technico Infotech visual featuring networking, computer and CCTV solutions",
  },
  {
    slug: "om-industries",
    name: "OM Industries",
    industry: "Industrial manufacturing",
    category: "Manufacturing",
    website: "https://omindustries.company/",
    headline: "Industrial enclosures, presented with clarity.",
    overview:
      "OM Industries manufactures fabrication panels and enclosures for electrical, electronic and industrial environments.",
    brief:
      "Help technical buyers understand the product range, compare enclosure types and move from browsing to an enquiry.",
    approach:
      "We structured the experience as a product-led catalogue, with clear routes through enclosure types and supporting details. The visual system gives the products room to lead while keeping enquiry paths easy to find.",
    focus: ["B2B content structure", "Product catalogue", "UX/UI", "Responsive website"],
    desktopPreview: "/assets/work/om-industries-desktop.webp",
    previewAlt: "Homepage preview of OM Industries' website",
  },
  {
    slug: "saraswati-educounselling",
    name: "Saraswati EduCounselling",
    industry: "Education & counselling",
    category: "Education",
    website: "https://saraswatieducounselling.com/",
    headline: "Helping students find a clearer career path.",
    overview:
      "Saraswati EduCounselling supports students with profile evaluation, aptitude and stream assessment, career counselling, and guidance for study in India and abroad.",
    brief:
      "Make a wide range of counselling pathways easier for students and families to understand, while keeping the tone reassuring and personal.",
    approach:
      "We organized the services around the decisions students face, from profile evaluation and stream selection to wider career and admission guidance. Clear sections and approachable language make the next step easier to find.",
    focus: ["Service architecture", "Student-first UX", "Responsive website", "Content design"],
    desktopPreview: "/assets/work/saraswati-educounselling-desktop.webp",
    previewAlt: "Homepage preview of Saraswati EduCounselling's website",
  },
];

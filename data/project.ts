export interface LocationItem {
  landmark: string;
  time: string;
  description: string;
  icon: string;
  image?: string;
}

export interface BusinessType {
  name: string;
  icon: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  brochureUrl: string;
}

export interface ProjectData {
  id: string;
  name: string;
  subName: string;
  tagline: string;
  location: string;
  heroDescription: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: {
    title: string;
    description: string;
    imageAlt: string;
  };
  connectivitySection: {
    title: string;
    description: string;
  };
  investmentSection: {
    title: string;
    description: string;
    highlights: string[];
  };
  ctaSection: {
    title: string;
    subtitle: string;
    primaryAction: string;
    secondaryAction: string;
  };
  locationProximity: LocationItem[];
  businessOpportunities: BusinessType[];
  whyChooseUs: { title: string; description: string; icon: string; image?: string }[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  contactInfo: ContactInfo;
}

export const project: ProjectData = {
  id: "india-worldmart",
  name: "India Worldmart",
  subName: "Premium SCO Plots on Dwarka Expressway",
  tagline: "An anti-gravity experience in business architecture.",
  location: "Sector 88A, Dwarka Expressway, Gurugram",
  heroDescription:
    "India WorldMart is an exclusive SCO (Shop-cum-Office) plotted project poised to become one of the most sought-after commercial hubs of Delhi NCR. Located on Dwarka Expressway with flexible layouts, prime location, and high ROI.",
  folderPath: "/images/indiaRenders",
  themeColor: "#C9A45C",
  gradient: "linear-gradient(135deg, #0F0F10 0%, #1E1E22 45%, #C9A45C 100%)",
  features: [
    "Freehold SCO plots with full ownership",
    "Basement + Ground + 4 Floors construction",
    "Premium business ecosystem on Dwarka Expressway",
  ],
  stats: [
    { label: "Location", val: "Sector 88A" },
    { label: "Type", val: "SCO Plots" },
    { label: "Savings Up To", val: "₹2.19 Cr" },
  ],
  section1: {
    title: "India Worldmart.",
    subtitle: "Premium SCO Plots on Dwarka Expressway, Gurugram.",
  },
  section2: {
    title: "Architecture that commands attention.",
    subtitle:
      "A sculptural business destination designed to elevate retail presence, footfall, and brand identity in one of Delhi NCR's fastest-emerging commercial corridors.",
  },
  section3: {
    title: "Built for modern movement.",
    subtitle:
      "Fluid circulation, premium frontage, and spatial planning that supports the future of commerce with Basement + Ground + Four Floor construction.",
  },
  section4: {
    title: "More than a building. A destination.",
    subtitle: "",
  },
  detailsSection: {
    title: "A New Landmark for Business",
    description:
      "India WorldMart brings you an exclusive opportunity to invest in premium SCO plots in Gurgaon, strategically located right on Dwarka Expressway, Sector 88A — one of the fastest-emerging commercial corridors in Delhi NCR. These Shop-Cum-Office (SCO) plots are designed for ambitious, future-ready businesses that demand prime visibility, seamless accessibility, and the advantage of owning a freehold commercial asset in a high-growth zone.",
    imageAlt: "India Worldmart architectural details",
  },
  connectivitySection: {
    title: "Connected to Opportunity",
    description:
      "Strategically positioned on Dwarka Expressway, one of the most promising commercial corridors in North India. Strong connectivity to IGI Airport, Cyber City, SPR, NH-48, and proposed metro stations, surrounded by a thriving residential catchment.",
  },
  investmentSection: {
    title: "Designed for Long-Term Value",
    description:
      "Investors and business owners alike are looking to buy SCO plots in Gurgaon that combine location, layout flexibility, and value appreciation — and India WorldMart delivers on all fronts. With pre-launch savings of up to ₹2.19 Cr, these SCO plots are open now.",
    highlights: [
      "High appreciation potential in an emerging business hub",
      "Flexible usage: retail, office, hospitality, healthcare",
      "Strong connectivity with metro, highways, airport & urban centers",
      "Freehold ownership ensures asset security",
      "Strategic placement within a thriving commercial-residential mix",
    ],
  },
  ctaSection: {
    title: "Own the future of commercial space.",
    subtitle:
      "Inventory is limited, and demand is increasing due to the project's prime location and fast-paced infrastructure development.",
    primaryAction: "Enquire Now",
    secondaryAction: "Download Brochure",
  },

  /* ── NEW SECTIONS ─────────────────────────────────────────────── */

  locationProximity: [
    {
      landmark: "Global City",
      time: "2 Min",
      description: "Opposite the site — premium residential & commercial township.",
      icon: "🏙️",
    },
    {
      landmark: "Yashobhoomi",
      time: "8-10 Min",
      description: "India's world-class convention centre driving massive footfall.",
      icon: "🏛️",
    },
    {
      landmark: "Proposed Diplomatic Enclave",
      time: "10 Min",
      description: "Upcoming international zone for foreign embassies and global missions.",
      icon: "🌐",
    },
    {
      landmark: "Rajiv Chowk",
      time: "10 Min",
      description: "One of the busiest commercial intersections in Gurgaon.",
      icon: "🔄",
    },
    {
      landmark: "Proposed Metro Station",
      time: "10 Min",
      description: "Upcoming metro connectivity for seamless public transit access.",
      icon: "🚇",
    },
    {
      landmark: "Medanta Hospital",
      time: "10-15 Min",
      description: "World-renowned multi-speciality hospital for healthcare access.",
      icon: "🏥",
    },
    {
      landmark: "IGI Airport T3",
      time: "15 Min",
      description: "India's largest international airport for superior global connectivity.",
      icon: "✈️",
      image: "/images/gallery/igi.jpg",
    },
    {
      landmark: "Manesar",
      time: "15 Min",
      description: "Emerging industrial & manufacturing hub with multiple MNCs.",
      icon: "🏭",
      image: "/images/gallery/Manesar.jpg",
    },
    {
      landmark: "Cyber City",
      time: "20 Min",
      description: "Heart of Gurugram's IT & corporate activity with tech firms and MNCs.",
      icon: "💼",
    },
    {
      landmark: "IFFCO Chowk",
      time: "25 Min",
      description: "Central point in Gurgaon's commercial landscape and major metro interchange.",
      icon: "🚉",
    },
  ],

  businessOpportunities: [
    {
      name: "Food & Dining",
      icon: "🍽️",
      description: "Food plazas, restaurants, rooftop cafes & bakeries",
    },
    {
      name: "Retail & Fashion",
      icon: "🛍️",
      description: "Boutique stores, showrooms & branded outlets",
    },
    {
      name: "Corporate Offices",
      icon: "🏢",
      description: "IT offices, consultancies & co-working hubs",
    },
    {
      name: "Healthcare",
      icon: "⚕️",
      description: "Medical clinics, diagnostics & wellness centres",
    },
    {
      name: "Wellness & Beauty",
      icon: "💆",
      description: "Salons, spas & fitness studios",
    },
    {
      name: "Entertainment",
      icon: "🎭",
      description: "Entertainment venues, gaming zones & showrooms",
    },
  ],

  whyChooseUs: [
    {
      title: "Freehold Ownership",
      description: "Full ownership rights with complete control over your commercial asset.",
      icon: "🏆",
    },
    {
      title: "B+G+4 Construction",
      description: "Basement + Ground + Four Floors permitted construction for maximum space.",
      icon: "🏗️",
    },
    {
      title: "Low Maintenance",
      description: "Premium infrastructure with low maintenance charges for better ROI.",
      icon: "💎",
    },
    {
      title: "Power & Parking",
      description: "Power backup, dedicated car parking, and secure gated entry.",
      icon: "⚡",
    },
    {
      title: "Modern Facade",
      description: "Contemporary architecture with landscaped areas and open atrium design.",
      icon: "✨",
    },
    {
      title: "Flexible Layouts",
      description: "Versatile floor plans suitable for retail, office, dining, wellness & more.",
      icon: "📐",
    },
  ],

  testimonials: [
    {
      quote:
        "What convinced me about India WorldMart was the location — right off Dwarka Expressway and still peaceful. I've seen prices inch up steadily, and I know it's just the beginning.",
      author: "Rajesh Malhotra",
      role: "Investor",
    },
    {
      quote:
        "The idea of owning an SCO plot in a premium commercial hub with proper infrastructure and RERA security was rare. India WorldMart gave me exactly that.",
      author: "Priya Sharma",
      role: "Business Owner",
    },
    {
      quote:
        "As an NRI, I was cautious — but the clear documentation, professional updates, and the project's prime positioning gave me confidence. My plot is already seeing appreciation.",
      author: "Arjun Kapoor",
      role: "NRI Investor",
    },
  ],

  faq: [
    {
      question: "What are SCO plots?",
      answer:
        "SCO stands for Shop-Cum-Office. These are freehold commercial plots where you can build a basement + ground + four-floor structure for retail, office, or mixed-use purposes.",
    },
    {
      question: "Where is India WorldMart located?",
      answer:
        "India WorldMart is located in Sector 88A on Dwarka Expressway, Gurugram — one of the fastest-growing commercial corridors in Delhi NCR.",
    },
    {
      question: "Is this a freehold property?",
      answer:
        "Yes, India WorldMart offers freehold SCO plots with full ownership rights. You have complete control over your commercial asset.",
    },
    {
      question: "What type of businesses can operate here?",
      answer:
        "The SCO plots support a wide range of businesses including retail showrooms, corporate offices, food plazas, medical clinics, salons, entertainment venues, co-working spaces, and more.",
    },
    {
      question: "What is the construction permission?",
      answer:
        "You are permitted to construct Basement + Ground + Four Floors (B+G+4) on your plot, offering generous commercial space.",
    },
    {
      question: "How far is India WorldMart from IGI Airport?",
      answer:
        "India WorldMart is approximately 15 minutes from IGI Airport Terminal 3, ensuring excellent connectivity for business travelers and global clients.",
    },
    {
      question: "What amenities are provided?",
      answer:
        "The project features power backup, dedicated car parking, gated entry, modern facade, landscaped areas, open atrium, and premium infrastructure with low maintenance charges.",
    },
    {
      question: "How can I book a plot or enquire?",
      answer:
        "You can call us at +91 9164001144, WhatsApp us at +91 7977749756, or fill out the contact form on this page. You can also email us at info@indiaworldmart.in.",
    },
  ],

  contactInfo: {
    address: "India WorldMart, Sector 88A, Dwarka Expressway, Gurugram",
    phone: "+91 9164001144",
    whatsapp: "+91 7977749756",
    email: "info@indiaworldmart.in",
    brochureUrl:
      "https://drive.google.com/uc?export=download&id=1RvKPFBT_QWzJkWWMm8nEynDILbuKKD9U",
  },
};

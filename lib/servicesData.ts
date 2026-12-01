export interface ServiceProject {
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accentColor: string;
  highlights: string[];
  liveUrl?: string;
}

export interface ServicePageData {
  slug: "web-development" | "ui-ux-design" | "graphic-design" | "fullstack-it";
  navLabel: string;
  plateTitle: string;
  title: string;
  intro: string;
  tagline: string;
  doorColor: string;
  trimColor: string;
  points: string[];
  projects: ServiceProject[];
}

export const SERVICES_DATA: ServicePageData[] = [
  {
    slug: "web-development",
    navLabel: "Web Development",
    plateTitle: "WEB DEVELOPER",
    title: "Web Development",
    intro:
      "Websites, WooCommerce stores and responsive platforms built end to end: from Elementor layout and theme customization to live launch and ongoing upkeep.",
    tagline: "WORDPRESS, ELEMENTOR & RESPONSIVE WEBSITES",
    doorColor: "#273c66",
    trimColor: "#18243d",
    points: [
      "Full-cycle website development with WordPress & Elementor",
      "Custom theme customization & WooCommerce store layouts",
      "Responsive front-end builds with HTML, CSS & JavaScript",
      "Site maintenance, content updates & performance checks",
      "Clean structure ready from sketch to live launch",
    ],
    projects: [
      {
        categoryLabel: "WORDPRESS • CLIENT BUILD",
        title: "Skills Share Hub Platform",
        subtitle: "Full-cycle WordPress & Elementor build",
        description:
          "Designed, customized and maintained a responsive web platform using WordPress and Elementor with structured course/service sections, fast mobile layouts, and ongoing content updates.",
        tags: ["WordPress", "Elementor", "Responsive UI"],
        accentColor: "#273c66",
        highlights: [
          "Custom Elementor section architecture",
          "Mobile-first responsive breakpoints",
          "Ongoing maintenance & troubleshooting",
        ],
      },
      {
        categoryLabel: "CORPORATE WEBSITE • M&T SERVICES",
        title: "M&T Services Company Website",
        subtitle: "Brand-aligned WordPress redesign & UX",
        description:
          "Managed and refined the company website on WordPress, improving visual clarity, service navigation, and brand consistency across desktop and mobile screens.",
        tags: ["WordPress", "Theme Customization", "UX Polish"],
        accentColor: "#1e3a5f",
        highlights: [
          "Streamlined service page hierarchy",
          "Consistent brand typography & visuals",
          "Cross-device layout optimization",
        ],
      },
      {
        categoryLabel: "E-COMMERCE • WOOCOMMERCE",
        title: "Custom WooCommerce Storefront",
        subtitle: "Product catalog, cart & checkout flow",
        description:
          "Built a conversion-focused online store powered by WooCommerce with clean product filtering, clear pricing cards, and smooth checkout steps.",
        tags: ["WooCommerce", "WordPress", "E-Commerce"],
        accentColor: "#2a4365",
        highlights: [
          "Structured product & category pages",
          "Streamlined cart and checkout UX",
          "Speed & SEO-ready markup",
        ],
      },
    ],
  },
  {
    slug: "ui-ux-design",
    navLabel: "UI/UX Design",
    plateTitle: "UI/UX DESIGNER",
    title: "UI/UX Design",
    intro:
      "User-centered interfaces, wireframes and responsive design systems crafted in Figma—turning complex requirements into clear, intuitive digital journeys.",
    tagline: "FIGMA WIREFRAMES, LAYOUTS & USER EXPERIENCE",
    doorColor: "#6e826b",
    trimColor: "#465444",
    points: [
      "User-focused interface layouts & clean visual hierarchy",
      "Wireframes & interactive design systems in Figma",
      "Responsive web & product flows for smooth navigation",
      "Balancing usability, readability & brand identity",
      "Iterative improvements based on real user feedback",
    ],
    projects: [
      {
        categoryLabel: "HEALTHCARE UX • PRODUCT INTERFACE",
        title: "Madina Pharmacy User Flow",
        subtitle: "End-to-end e-pharmacy & AI assistant UX",
        description:
          "Crafted the complete user journey for an online pharmacy—from medicine search and cart management to cash-on-delivery checkout and an integrated AI health guidance chat.",
        tags: ["Figma", "User Flows", "Healthcare UI"],
        accentColor: "#4a6347",
        highlights: [
          "Friction-free medicine search & order flow",
          "Accessible AI chatbot panel design",
          "Clear visual hierarchy for all age groups",
        ],
      },
      {
        categoryLabel: "WEB INTERFACE • CODEALPHA",
        title: "Responsive Web UI Kit & Layouts",
        subtitle: "Component-driven front-end UI systems",
        description:
          "Designed and prototyped modern landing pages and interactive web components focusing on spacing, typography scale, and mobile usability.",
        tags: ["UI Systems", "Wireframing", "Prototyping"],
        accentColor: "#5c7459",
        highlights: [
          "Reusable cards, buttons & form states",
          "Consistent grid & spacing tokens",
          "Interactive Figma prototypes",
        ],
      },
    ],
  },
  {
    slug: "graphic-design",
    navLabel: "Graphic Design",
    plateTitle: "GRAPHIC DESIGNER",
    title: "Graphic Design",
    intro:
      "Brand-true visual creatives, social media campaigns and typography-driven layouts built with Adobe Illustrator and Photoshop.",
    tagline: "VISUAL CONTENT TRUE TO THE BRAND",
    doorColor: "#9c572b",
    trimColor: "#633518",
    points: [
      "Brand, audience & tone alignment across every visual",
      "Social media creatives & campaign graphics in Photoshop & Illustrator",
      "Strong typography, color harmony & clear layout balance",
      "Consistent visual identity across marketing channels",
      "Platform-ready assets tailored for web & print",
    ],
    projects: [
      {
        categoryLabel: "BRAND & SOCIAL MEDIA • M&T SERVICES",
        title: "Social Media Campaign Suite",
        subtitle: "Cohesive brand graphics & promotional posts",
        description:
          "Created a consistent library of social media creatives, announcements, and brand visuals in Adobe Illustrator and Photoshop tailored for audience engagement.",
        tags: ["Adobe Illustrator", "Photoshop", "Brand Identity"],
        accentColor: "#8c4a20",
        highlights: [
          "Unified color palette & type hierarchy",
          "Multi-platform social post templates",
          "High-clarity promotional layouts",
        ],
      },
      {
        categoryLabel: "CERTIFIED CREATIVE WORK • NFTP",
        title: "Typography & Visual Identity Posters",
        subtitle: "Editorial layouts & print/digital creatives",
        description:
          "Produced typography-led posters, visual compositions, and brand assets applying Adobe Creative Suite principles mastered during NFTF Graphic Design certification.",
        tags: ["Typography", "Adobe Creative Suite", "Visual Design"],
        accentColor: "#783f1b",
        highlights: [
          "Balanced grid & expressive typography",
          "Print-ready and web-optimized exports",
          "Strong focal point & contrast control",
        ],
      },
    ],
  },
  {
    slug: "fullstack-it",
    navLabel: "Full-Stack & IT",
    plateTitle: "FULL-STACK & IT",
    title: "Full-Stack & IT Systems",
    intro:
      "Full-stack web applications with React, Node/Express & MongoDB/MySQL alongside real-world software deployment and institutional IT support.",
    tagline: "REACT, NODE/EXPRESS, DATABASES & DEPLOYMENT",
    doorColor: "#4b4453",
    trimColor: "#2e2933",
    points: [
      "Web apps with React.js, Node.js & Express.js (e.g. Madina Pharmacy)",
      "Database handling with MongoDB & MySQL",
      "Campus Management System development & multi-school deployment",
      "Staff training, system rollout & technical troubleshooting",
      "Reliable end-to-end execution from code to support",
    ],
    projects: [
      {
        categoryLabel: "FINAL YEAR PROJECT • MERN + AI",
        title: "Madina Pharmacy — AI Online Pharmacy",
        subtitle: "React.js, Node.js, Express.js & MongoDB",
        description:
          "Full-stack online pharmacy platform featuring product browsing, cart management, order processing, cash-on-delivery, and an integrated AI chatbot for basic health guidance.",
        tags: ["React.js", "Node.js", "Express.js", "MongoDB", "AI Chatbot"],
        accentColor: "#4338ca",
        highlights: [
          "Full MERN stack REST API & database",
          "Integrated AI health guidance assistant",
          "Cart, order tracking & COD workflow",
        ],
      },
      {
        categoryLabel: "GOVERNMENT IT DEPLOYMENT • CAMPUS SYSTEM",
        title: "Multi-School Campus Management System",
        subtitle: "Development, rollout & staff training",
        description:
          "Contributed to building and deploying a Campus Management System across multiple schools under the Director of IT, leading staff onboarding and technical troubleshooting.",
        tags: ["System Deployment", "MySQL", "IT Support"],
        accentColor: "#3f3847",
        highlights: [
          "Deployed across multiple school campuses",
          "Hands-on staff training & documentation",
          "Live database & technical troubleshooting",
        ],
      },
    ],
  },
];
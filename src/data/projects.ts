export type ProjectStatus = "LIVE IN PRODUCTION" | "IN DEVELOPMENT" | "BETA" | "COMPLETED";
export type ProjectCategory = "Mobile Application" | "Web SaaS Application" | "AI SaaS Platform";

export interface Project {
  id: string;
  number: string;
  gen: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  overview: string;
  features: string[];
  technologies: string[];
  targetMarkets?: string[];
  contribution: string[];
  images: string[];
  primaryImage: string;
  mockupType: "mobile" | "browser" | "laptop";
}

export const projects: Project[] = [
  {
    id: "bankey-jobs",
    number: "01",
    gen: "Gen 4",
    name: "Bankey Jobs",
    category: "Mobile Application",
    status: "LIVE IN PRODUCTION",
    description:
      "An Android-first job discovery application designed to help candidates explore banking-sector career opportunities across multiple countries.",
    overview:
      "Bankey Jobs connects banking professionals with career opportunities across Pakistan, Saudi Arabia, UAE, India and Qatar. Built with Flutter and backed by MongoDB Atlas, it delivers a smooth job discovery experience with admin-managed content, push notifications and monetization through Google AdMob.",
    features: [
      "Banking job discovery by country",
      "Job information and application links",
      "Search and browsing workflows",
      "User authentication (Clerk)",
      "Admin-controlled job management",
      "Push notifications (FCM)",
      "Application analytics (Firebase)",
      "Monetization via Google AdMob",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Material Design 3",
      "Clerk",
      "MongoDB Atlas",
      "Firebase Cloud Messaging",
      "Firebase Analytics",
      "Google AdMob",
    ],
    targetMarkets: ["Pakistan", "Saudi Arabia", "UAE", "India", "Qatar"],
    contribution: [
      "Product planning",
      "UI/UX implementation",
      "Flutter application development",
      "Backend and database integration",
      "Authentication setup",
      "Admin workflows",
      "Push notification integration",
      "Testing and debugging",
      "Production deployment",
      "Maintenance and release improvements",
    ],
    images: [
      "/bankey jobs images/bankey jobs country pakistan.png",
      "/bankey jobs images/bankey jobs country saudi arabia.png",
      "/bankey jobs images/baney jobs country uae.png",
      "/bankey jobs images/bankey jobs country india.png",
      "/bankey jobs images/bankey jobs country qatar.png",
    ],
    primaryImage: "/bankey jobs images/bankey jobs country pakistan.png",
    mockupType: "mobile",
  },
  {
    id: "apna-millionaire-business",
    number: "02",
    gen: "Gen 3",
    name: "Apna Millionaire Business",
    category: "Mobile Application",
    status: "COMPLETED",
    description:
      "An AI-powered business discovery and planning product designed to help people explore business ideas according to their investment budgets and understand how to launch them.",
    overview:
      "Apna Millionaire Business helps aspiring entrepreneurs discover viable business ideas matched to their available investment. It provides detailed planning information, investment breakdowns, revenue scenarios and step-by-step business roadmaps.",
    features: [
      "Business idea discovery by investment budget",
      "Category-based filtering",
      "Business planning information",
      "Investment breakdowns and revenue scenarios",
      "30-day, 90-day and 12-month business roadmaps",
      "Subscription-based access",
      "Admin-controlled content management",
      "Community support screen",
    ],
    technologies: ["Flutter", "Dart", "Clerk", "MongoDB", "Node.js", "REST APIs"],
    contribution: [
      "Product planning",
      "UI/UX implementation",
      "Flutter development",
      "Backend integration",
      "Subscription workflows",
      "Content management",
    ],
    images: [
      "/apna millionaire bussiness images/apna millionaire explore industry.png",
      "/apna millionaire bussiness images/apna millionaire business app Favorite screen.jpg",
      "/apna millionaire bussiness images/apna millionaire business app profile.png",
      "/apna millionaire bussiness images/apna millionaire business app subscription plan buying screen.png",
      "/apna millionaire bussiness images/apna millionaire business subscription plan.png",
      "/apna millionaire bussiness images/apna millionaire business app community support.png",
    ],
    primaryImage: "/apna millionaire bussiness images/apna millionaire explore industry.png",
    mockupType: "mobile",
  },
  {
    id: "apna-career",
    number: "03",
    gen: "Gen 5",
    name: "Apna Career",
    category: "Mobile Application",
    status: "IN DEVELOPMENT",
    description:
      "A career exploration and guidance product designed to help students and graduates understand their skills, explore professional industries and discover relevant career paths.",
    overview:
      "Apna Career guides students and fresh graduates through career discovery — mapping skills to professions, exploring industries, and finding jobs and internships suited to their background.",
    features: [
      "Career discovery and industry exploration",
      "Profession and skill mapping",
      "Career guidance and planning",
      "Future career opportunities",
      "Job and internship discovery",
      "Skills development resources",
      "Community and support",
      "Premium subscription plans",
    ],
    technologies: ["Flutter", "Dart", "MongoDB", "REST APIs"],
    contribution: [
      "Product planning",
      "UI/UX design and implementation",
      "Flutter development",
      "Backend integration",
    ],
    images: [
      "/apna career images/apna career ui ux.png",
      "/apna career images/apna career explore industry screen.png",
      "/apna career images/apna career skills catalouge.png",
      "/apna career images/apna career profile screen.png",
      "/apna career images/apna career plans buying screen.png",
      "/apna career images/apna career plan moniter & plan buying screen.png",
      "/apna career images/apna career community & support screen.png",
    ],
    primaryImage: "/apna career images/apna career ui ux.png",
    mockupType: "mobile",
  },
  {
    id: "apna-restaurants",
    number: "04",
    gen: "Gen 6",
    name: "Apna Restaurants",
    category: "Web SaaS Application",
    status: "IN DEVELOPMENT",
    description:
      "An integrated restaurant management and financial intelligence SaaS platform designed to help restaurant owners manage daily operations and understand business performance.",
    overview:
      "Apna Restaurants gives restaurant owners a unified platform to manage operations, track finances and understand business performance through intelligent dashboards and analytics.",
    features: [
      "Restaurant financial intelligence",
      "Revenue and expense tracking",
      "Food cost management and recipe costing",
      "Inventory management",
      "Orders and kitchen workflows",
      "Supplier management",
      "Staff management",
      "Restaurant analytics",
      "AI-powered business intelligence",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    targetMarkets: ["Pakistan", "Saudi Arabia", "UAE", "India", "Qatar"],
    contribution: [
      "Product planning and architecture",
      "UI/UX design and implementation",
      "Frontend development",
      "Backend and database setup",
      "Analytics integration",
    ],
    images: [],
    primaryImage: "",
    mockupType: "browser",
  },
  {
    id: "apna-radar",
    number: "05",
    gen: "Gen 10",
    name: "Apna Radar",
    category: "AI SaaS Platform",
    status: "IN DEVELOPMENT",
    description:
      "An AI-powered financial intelligence and business management SaaS concept designed to give founders and CEOs a clear view of their company's financial position.",
    overview:
      "Apna Radar is an AI-native financial intelligence platform built for founders and CEOs. It consolidates revenue, expenses, payroll, invoices, and cash flow into a unified dashboard with AI-powered insights.",
    features: [
      "CEO Dashboard",
      "Revenue & Expenses tracking",
      "Invoice management",
      "Client payments",
      "Payroll management",
      "Budget management",
      "Cash flow analysis",
      "Profit & Loss reporting",
      "Business analytics",
      "AI Financial Intelligence",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
      "Recharts",
      "Supabase",
      "PostgreSQL",
      "Resend",
      "PostHog",
      "Sentry",
      "Vercel",
    ],
    contribution: [
      "Product planning and architecture",
      "UI/UX design and implementation",
      "Full-stack development",
      "Database design",
      "AI integration",
      "Analytics setup",
    ],
    images: [
      "/apna radar images/apna radar ui ux image .png",
      "/apna radar images/apna radar analytics screen.png",
      "/apna radar images/apna radar payroll screen.png",
    ],
    primaryImage: "/apna radar images/apna radar ui ux image .png",
    mockupType: "browser",
  },
];

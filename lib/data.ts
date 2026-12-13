export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: "Active" | "Completed";
  liveUrl?: string;
  githubUrl?: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  label: string;
  value: string;
  href?: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    id: "website",
    title: "Website Development",
    description: "Custom, high-performance websites built with modern technologies. From landing pages to complex web applications, we create digital experiences that engage users and drive results.",
    icon: "Building",
    features: ["Custom designs", "Responsive layouts", "Performance optimized", "CMS integration"],
  },
  {
    id: "webapp",
    title: "Web Application Development",
    description: "Full-stack web applications tailored to your business needs. Scalable architectures, real-time features, and seamless user experiences across all platforms.",
    icon: "Laptop",
    features: ["Full-stack development", "Real-time features", "Scalable architecture", "Cross-platform"],
  },
  {
    id: "software",
    title: "Custom Software Development",
    description: "Bespoke software solutions designed to solve unique business challenges. From desktop applications to enterprise systems, we build software that works for you.",
    icon: "Users",
    features: ["Bespoke solutions", "Enterprise-grade", "Integration-ready", "Maintenance included"],
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Intuitive and beautiful user interfaces combined with seamless user experiences. We design with your users in mind, creating interfaces that are both functional and delightful.",
    icon: "Globe",
    features: ["User research", "Wireframing", "Prototyping", "Usability testing"],
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    description: "Secure and scalable online stores built for conversion. From product catalogs to payment integrations, we create e-commerce experiences that turn visitors into customers.",
    icon: "Phone",
    features: ["Product catalogs", "Payment gateways", "Inventory management", "Order tracking"],
  },
  {
    id: "api",
    title: "API Integration",
    description: "Seamless connectivity between your existing systems and new applications. We integrate third-party APIs, payment processors, and custom services to streamline your operations.",
    icon: "Shield",
    features: ["Third-party APIs", "Payment processors", "Custom services", "Data synchronization"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "DenBooks 360",
    category: "SaaS Platform",
    description: "Operating suite for citizen service centers, integrating portal wallet management, thermal receipt printing, shift drawer reconciliation, and automated WhatsApp Khata reminders.",
    technologies: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS v4", "shadcn/ui"],
    status: "Active",
    liveUrl: "https://sha313786.github.io/srb-studios/",
    githubUrl: "https://github.com/sha313786/srb-studios",
  },
  {
    id: 2,
    title: "Al Hashimi LLC",
    category: "Corporate Website",
    description: "Professional corporate website for Al Hashimi LLC, showcasing their legal and business services with a premium digital presence.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "SRB NEXUS",
    category: "Platform",
    description: "A comprehensive platform connecting service providers with clients, featuring real-time booking, payment integration, and user dashboards.",
    technologies: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS v4"],
    status: "Active",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Digital Den 360",
    category: "Digital Presence",
    description: "Digital solution for DenBooks agency, featuring modern design, service showcases, and client engagement tools.",
    technologies: ["Next.js 16", "React 19", "Tailwind CSS v4", "lucide-react"],
    status: "Completed",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: "Discovery",
    description: "We begin by understanding your business goals, target audience, and requirements. Through workshops and research, we identify the key features and technical needs for your project.",
    icon: "Calendar",
  },
  {
    id: 2,
    title: "Planning",
    description: "We create a detailed project plan including architecture, technology stack, timelines, and milestones. This phase ensures clarity and alignment before development begins.",
    icon: "Microscope",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Our designers create wireframes and high-fidelity mockups focused on user experience and visual appeal. We ensure the design is both beautiful and functional, with intuitive navigation.",
    icon: "Palette",
  },
  {
    id: 4,
    title: "Development",
    description: "Using modern technologies and best practices, we build your custom solution. Following agile methodology, we deliver incremental value through regular sprints and continuous feedback.",
    icon: "Code",
  },
  {
    id: 5,
    title: "Testing",
    description: "Comprehensive testing including unit tests, integration tests, and user acceptance testing. We ensure performance, security, and compatibility across all devices and browsers before launch.",
    icon: "Shield",
  },
  {
    id: 6,
    title: "Deployment",
    description: "We deploy your solution to production with minimal downtime. Our DevOps setup ensures smooth deployment, domain configuration, and post-launch monitoring for a successful launch.",
    icon: "Zap",
  },
];

export const CONTACT_INFO: ContactInfo[] = [
  { label: "Email", value: "srbstudiosofficial@gmail.com", href: "mailto:srbstudiosofficial@gmail.com", icon: "Mail" },
  { label: "Phone", value: "+91 7559084152", href: "tel:+917559084152", icon: "Phone" },
  { label: "Location", value: "SRB Studios, Kerala, India", icon: "MapPin" },
  { label: "Website", value: "https://sha313786.github.io/srb-studios/", href: "https://sha313786.github.io/srb-studios/", icon: "Globe" },
];

export const ESTIMATOR_SERVICES = [
  { id: "website", label: "Website Development", basePrice: 25000, timeline: "2-4 weeks" },
  { id: "webapp", label: "Web Application", basePrice: 75000, timeline: "6-12 weeks" },
  { id: "software", label: "Custom Software", basePrice: 100000, timeline: "8-16 weeks" },
  { id: "uiux", label: "UI/UX Design", basePrice: 35000, timeline: "3-6 weeks" },
  { id: "ecommerce", label: "E-commerce", basePrice: 50000, timeline: "4-8 weeks" },
  { id: "api", label: "API Integration", basePrice: 20000, timeline: "1-3 weeks" },
];

export const ESTIMATOR_COMPLEXITIES = [
  { id: "simple", label: "Simple", multiplier: 1.0, description: "Standard features, minimal customization" },
  { id: "standard", label: "Standard", multiplier: 1.5, description: "Custom features, third-party integrations" },
  { id: "complex", label: "Complex", multiplier: 2.5, description: "Advanced features, real-time, high scale" },
];

export const ESTIMATOR_FEATURES = [
  { id: "cms", label: "CMS Integration", price: 15000 },
  { id: "auth", label: "Authentication System", price: 10000 },
  { id: "payment", label: "Payment Gateway", price: 12000 },
  { id: "realtime", label: "Real-time Features", price: 20000 },
  { id: "dashboard", label: "Admin Dashboard", price: 18000 },
  { id: "api", label: "Custom API", price: 15000 },
  { id: "multilang", label: "Multi-language", price: 10000 },
  { id: "seo", label: "Advanced SEO", price: 8000 },
];
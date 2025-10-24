export const COMPANY_INFO = {
  name: "Tesla Electronics",
  email: "sales@teslaelectronics.ca",
  phone: "519-722-0063",
  location: "Kitchener, ON, Canada",
  description: "Global industrial procurement and consulting solutions for oil & gas industries",
} as const;

export const SERVICES = [
  {
    id: "mechanical",
    title: "Mechanical Products",
    description:
      "Premium mechanical components engineered for reliability and performance in demanding industrial applications.",
    products: [
      "Seamless & Welded Pipes",
      "Industrial Flanges",
      "Pipe Fittings (Elbows & Tees)",
      "High-Grade Fasteners",
      "Industrial Valves",
      "Gaskets & Packing Solutions",
    ],
    icon: "Settings",
  },
  {
    id: "electrical",
    title: "Electrical Solutions",
    description:
      "Comprehensive electrical systems and components certified for hazardous environments and critical applications.",
    products: [
      "Industrial Cables & Wires",
      "Explosion-Proof Lighting",
      "Conduit Systems & Fittings",
      "Cable Glands & Accessories",
      "Earthing & Lightning Protection",
      "Cable Installation Systems",
    ],
    icon: "Zap",
  },
  {
    id: "instrumentation",
    title: "Instrumentation",
    description:
      "Precision instrumentation products for accurate measurement and control in industrial systems worldwide.",
    products: [
      "Seamless Tubes",
      "Copper & Monel Tubing",
      "Precision Tube Fittings",
      "Tee Fittings",
      "Control Valves",
      "Manifold Systems",
    ],
    icon: "Gauge",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Request & Specification",
    description:
      "Submit your requirements with detailed specifications. We acknowledge and review your needs within hours.",
  },
  {
    step: 2,
    title: "Sourcing & Quotation",
    description:
      "Our experts identify qualified manufacturers and provide competitive quotes with delivery timelines.",
  },
  {
    step: 3,
    title: "Order Processing",
    description:
      "Upon approval, we handle procurement, quality assurance, and all documentation requirements.",
  },
  {
    step: 4,
    title: "Logistics & Delivery",
    description:
      "We manage shipping, customs clearance, import duties, and ensure timely delivery to your location.",
  },
] as const;

export const MARKETS = [
  "Middle East",
  "Canada",
  "United States",
  "Global Operations",
] as const;

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "How It Works" },
  { href: "#contact", label: "Contact" },
] as const;

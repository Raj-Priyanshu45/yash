export const profile = {
  name: "Yash Chaudhary",
  shortName: "YC",
  role: "Backend developer",
  focus: "Spring Boot systems & real-time APIs",
  tagline: "Quiet infrastructure for noisy problems.",
  location: "Tumkur, Karnataka, India",
  email: "yash01gzb@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/yash-chaudhary-57020232b/",
    leetcode: "https://leetcode.com/u/CipherNode/",
    github: "https://github.com/Raj-Priyanshu45",
  },
  education: {
    institution: "Siddaganga Institute of Technology",
    degree: "B.E. Information Science and Engineering",
    cgpa: "8.84",
    period: "2024 — Present",
  },
} as const;

export const navigation = [
  { id: "profile", label: "Profile", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "work", label: "Work", number: "03" },
  { id: "stack", label: "Stack", number: "04" },
  { id: "contact", label: "Contact", number: "07" },
] as const;

export const experience = [
  {
    period: "2025 — NOW",
    role: "Coordinator",
    organisation: "AI Brewary",
    context: "Technical Club of SIT",
    summary:
      "Coordinated 5+ technical events and workshops benefiting 400+ students, while collaborating on the club’s technical projects inside a shared engineering workflow.",
    notes: ["Technical events", "Workshops", "Shared workflow"],
  },
  {
    period: "2025 — NOW",
    role: "Coordinator",
    organisation: "Quizzing",
    context: "Non-Technical Club of SIT",
    summary: "Coordinated 3+ management events for the club.",
    notes: ["Operations", "Management", "Coordination"],
  },
] as const;

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  year: string;
  summary: string;
  details: readonly string[];
  stack: readonly string[];
  linkLabel: string;
  link?: string;
};

export const projects: readonly Project[] = [
  {
    id: "chatcom",
    number: "01",
    name: "ChatCom",
    category: "Real-time / Spring Boot",
    year: "LIVE",
    summary:
      "A real-time chat backend over WebSocket/STOMP with public, private and direct-message rooms, self-built authentication, media delivery and a deployed live demo.",
    details: [
      "Public, password-protected private and one-to-one DM rooms with live message edit/soft-delete, paginated history and reconnect sync.",
      "Cookie-based JWT authentication with SHA-256-hashed refresh-token rotation, email verification, password reset and Google OAuth2 login.",
      "Secured WebSocket handshake using 30-second one-time tickets and server-side room membership checks on every SUBSCRIBE and SEND.",
      "Cloudinary media uploads, multi-stage Docker deployment and Swagger/OpenAPI documentation.",
    ],
    stack: ["Java 21", "Spring Boot", "WebSocket/STOMP", "MongoDB", "Spring Security", "Cloudinary", "Docker"],
    linkLabel: "Live demo",
    link: "https://chat-app-sole-xdev.vercel.app/",
  },
  {
    id: "shopnetic",
    number: "02",
    name: "ShopNetic",
    category: "Commerce / Multi-role",
    year: "BUILD",
    summary:
      "A multi-role commerce backend covering catalog, SKU inventory, cart-to-checkout, warehouse resolution and vendor approval with Keycloak-backed authorization.",
    details: [
      "Customer, Seller, Vendor, Admin, Support and Warehouse roles secured with Keycloak JWT and @PreAuthorize RBAC.",
      "Variant and SKU-level inventory, cart-to-checkout ordering and warehouse auto-resolution by shipping state.",
      "Vendor onboarding and admin approval workflow, Cloudinary uploads and asynchronous transactional email.",
    ],
    stack: ["Spring Boot", "MySQL", "Keycloak", "Spring Security", "Cloudinary", "Virtual Threads"],
    linkLabel: "Walkthrough",
  },
  {
    id: "gateway",
    number: "03",
    name: "Distributed API Gateway",
    category: "Routing / Resilience",
    year: "BUILD",
    summary:
      "A reactive Spring Cloud Gateway that centralizes identity, role-aware routing, rate limiting, circuit breaking and end-to-end tracing.",
    details: [
      "Reactive gateway centralizing JWT authentication and role-based route authorization for downstream services.",
      "Per-user Redis token-bucket rate limiting, Resilience4j circuit breaking and fallback routing.",
      "Distributed tracing exported to Jaeger and a custom GatewayFilterFactory for rate-limit scenarios.",
    ],
    stack: ["Spring Cloud Gateway", "Redis", "Resilience4j", "Keycloak", "Jaeger", "WebFlux"],
    linkLabel: "Walkthrough",
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["Java 21", "SQL"],
  },
  {
    label: "Spring",
    items: [
      "Spring Boot",
      "Spring WebSocket",
      "Spring Security",
      "Spring Data MongoDB",
      "Spring Data JPA",
      "Spring Cloud Gateway",
      "Spring OAuth2 Client",
      "Spring Mail",
      "Resilience4j",
      "Bean Validation",
      "Lombok",
    ],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL", "Redis"],
  },
  {
    label: "Security",
    items: [
      "JWT",
      "Refresh Token Rotation",
      "OAuth2/OIDC",
      "Keycloak",
      "RBAC",
      "HttpOnly Cookies",
      "BCrypt",
      "Email Verification",
      "Password Reset",
    ],
  },
  {
    label: "Delivery",
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "Maven",
      "Gradle",
      "Postman",
      "Swagger/OpenAPI",
      "Testcontainers",
      "Jaeger",
      "Cloudinary",
      "Linux",
    ],
  },
  {
    label: "Practice",
    items: [
      "REST APIs",
      "WebSocket/STOMP",
      "Real-time messaging",
      "Pub/Sub",
      "Microservices",
      "API gateway",
      "Rate limiting",
      "Circuit breaker",
      "Distributed tracing",
      "Virtual threads",
      "Asynchronous processing",
      "DSA",
    ],
  },
] as const;

export const signals = [
  { value: "400+", label: "Students reached", note: "Technical events & workshops" },
  { value: "5+", label: "Technical events", note: "Coordinated with AI Brewary" },
  { value: "3+", label: "Management events", note: "Coordinated with Quizzing" },
  { value: "8.84", label: "CGPA / 10", note: "Information Science & Engineering" },
] as const;

export const marqueeItems = [
  "SPRING BOOT",
  "JAVA 21",
  "WEBSOCKET/STOMP",
  "SPRING SECURITY",
  "MONGODB",
  "REDIS",
  "KEYCLOAK",
  "DOCKER",
  "OBSERVABILITY",
] as const;

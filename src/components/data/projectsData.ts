export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    year: string;
    logo?: string;
    summary: {
      es: string;
      en: string;
    };
    problem: {
      es: string;
      en: string;
    };
    architecture: {
      es: string;
      en: string;
    };
    stack: string[];
    liveUrl?: string;
    repoUrl?: string;
    previewImage?: string;
  }
  
  export const projectsData: ProjectItem[] = [
    {
      id: "pick-time-book",
      title: "Pick-Time Book",
      category: "SaaS",
      year: "2026",
      logo: "/picktimebook.png",
      summary: {
        es: "SaaS multi-nicho para citas, mapas, staff, campañas de retención, activación por cupones con vigencia y suscripciones con Stripe.",
        en: "Multi-niche SaaS for bookings, maps, staff, retention campaigns, date-validated coupon activation, and Stripe subscriptions.",
      },
      problem: {
        es: "Negocios de servicios perdían reservas por citas cruzadas, gestión manual del staff, falta de ubicación en mapas, poca retención y necesidad de controlar activaciones, roles, vigencias y sostenibilidad operativa.",
        en: "Service businesses lost bookings to overlapping appointments, manual staff scheduling, missing map locations, weak retention, and the need to govern activations, roles, validity windows, and app sustainability.",
      },
      architecture: {
        es: "Monorepo en Turborepo con React Native y Expo (Web e iOS). Incluye mapas, nichos y ambientes parametrizables, gestión de staff, reportes, campañas de retención automáticas o configurables, activación con cupones generados por el administrador, configuración de roles, validación de fechas de uso, cobros para el sustento de las apps, suscripciones mensuales con Stripe, login con Google y Apple, y notificaciones vía Push y Telegram.",
        en: "Turborepo monorepo powered by React Native and Expo (Web & iOS). Includes map integration, customizable niches and workspaces, staff management, reports, automated or configurable retention campaigns, admin-generated coupon activation, role configuration, date-window validation, monetization to sustain the apps, Stripe monthly billing, Google & Apple login, and Push & Telegram notifications.",
      },
      stack: [
        "Turborepo",
        "Expo",
        "React Native",
        "Maps",
        "Stripe",
        "RBAC & Coupons",
        "Push & Telegram",
      ],
      liveUrl: "https://picktimebook.com",
    },
    {
      id: "viviendo-en-usa",
      title: "Viviendo en USA",
      category: "Mobile & Web",
      year: "2026",
      logo: "/viviendoenusa.png",
      summary: {
        es: "Plataforma comunitaria web, móvil y con mapas que conecta a hispanohablantes en EE. UU. con abogados, empleos, eventos y negocios locales.",
        en: "Web, mobile, and map-enabled community platform connecting Spanish speakers in the US with local lawyers, jobs, events, and small businesses.",
      },
      problem: {
        es: "Información dispersa, dificultad para ubicar servicios cercanos en el mapa y falta de directorios confiables en español para encontrar apoyo, empleo y negocios locales.",
        en: "Scattered information, difficulty locating nearby services on a map, and a lack of reliable Spanish-language directories for support, jobs, and local businesses.",
      },
      architecture: {
        es: "Monorepo en Turborepo con app móvil publicada en App Store (React Native/Expo), web e integración con mapas para explorar servicios y negocios locales, respaldado por Node.js, Express, Drizzle ORM y PostgreSQL sobre Supabase.",
        en: "Turborepo monorepo with an iOS app live on the App Store (React Native/Expo), web, and map integration to explore local services and businesses, backed by Node.js, Express, Drizzle ORM, and PostgreSQL on Supabase.",
      },
      stack: [
        "Turborepo",
        "React Native",
        "Expo",
        "Maps",
        "Node.js",
        "PostgreSQL",
        "Supabase",
      ],
      liveUrl: "https://viviendoenusa.app",
    },
    {
      id: "tuty-yeya-sweets",
      title: "Tuty & Yeya Sweets",
      category: "E-Commerce",
      year: "2026",
      logo: "/tutyyeya.png",
      summary: {
        es: "Tienda en línea a medida para repostería artesanal con gestión de inventario, precios, carrito y notificaciones automáticas.",
        en: "Custom e-commerce storefront for an artisanal sweets business with inventory and pricing management, shopping cart, and automated notifications.",
      },
      problem: {
        es: "Los pedidos manuales limitaban el crecimiento y dificultaban controlar precios, disponibilidad de productos y seguimiento de órdenes en tiempo real.",
        en: "Manual order handling slowed growth and made it difficult to manage pricing, product availability, and real-time order tracking.",
      },
      architecture: {
        es: "Aplicación web con administración de inventario y precios, carrito de compras, notificaciones automáticas por Telegram y correo al recibir pedidos, y optimización SEO con Google Analytics y Tag Manager.",
        en: "Web application with inventory and pricing administration, shopping cart, automated Telegram and email order notifications, and SEO optimization with Google Analytics & Tag Manager.",
      },
      stack: [
        "TypeScript",
        "React",
        "Telegram Bot",
        "SEO",
        "Google Analytics",
      ],
      liveUrl: "https://tutyyeyasweets.com",
    },
  ];
  
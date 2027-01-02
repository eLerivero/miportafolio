export type ProjectCategory = 'institucional' | 'arquitectura' | 'saas' | 'producto';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  badgeLabel?: string;
  highlightMetric: string;
  summary: string;
  architecturePoints: string[];
  stack: string[];
}

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'institucional', label: 'Sector Marítimo & Institucional' },
  { id: 'arquitectura', label: 'Arquitectura & APIs' },
  { id: 'saas', label: 'SaaS & ERP' },
  { id: 'producto', label: 'Web, Apps & Mobile' },
];

export const projects: Project[] = [
  {
    id: 'avila-core',
    title: 'Ávila Core — Inspecciones Navales',
    subtitle: 'Plataforma de Gestión de Inspecciones Navales en Venezuela & Portal Único INEAWEB',
    category: 'institucional',
    categoryLabel: 'Sector Marítimo & Institucional',
    featured: true,
    badgeLabel: 'Repositorio Privado · Demo bajo solicitud',
    highlightMetric: 'Inspecciones Navales SARC + DocsFlow FSM + Tiempo Real',
    summary:
      'Sistema institucional desarrollado en PHP 8.5 y Laravel 13 para la gestión integral de inspecciones navales en Venezuela (formato y escalas SARC FMT-INEA-SARC-001), integrado con catálogos marítimos SOLAS/RENAVE/SINEA y flujos documentales automatizados.',
    architecturePoints: [
      'Módulo especializado de Inspecciones Navales con bandeja de solicitudes, evaluación de inspectores N:M (SINEA), catálogos de buques/propietarios (RENAVE) y equipos de seguridad marítima SOLAS.',
      'Motor de flujos de atención DocsFlow basado en Máquinas de Estados Finitos (FSM), notificaciones en tiempo real con Laravel Reverb y control granular RBAC con Spatie Permissions.',
      'Integración directa vía API con el microservicio Expediente Digital Único (SSOT), auditoría modular inmutable, onboarding OTP, soporte PWA y pruebas automatizadas con Pest PHP 4.',
    ],
    stack: [
      'PHP 8.5',
      'Laravel 13',
      'Laravel Reverb',
      'Sanctum',
      'PostgreSQL',
      'Spatie RBAC',
      'Alpine.js',
      'Tailwind CSS',
      'Pest PHP 4',
    ],
  },
  {
    id: 'intrainea',
    title: 'IntraINEA — Intranet Institucional & OMI IMSAS',
    subtitle: 'Plataforma Corporativa 100% Offline (Zero-CDN), AD Multidominio y Suite de Auditoría OMI',
    category: 'institucional',
    categoryLabel: 'Sector Marítimo & Institucional',
    featured: true,
    badgeLabel: 'Repositorio Privado · Sistema Institucional',
    highlightMetric: 'Zero-CDN · Suite OMI IMSAS (69 SAQ) + 5.7 ms DataTables',
    summary:
      'Intranet institucional del INEA diseñada bajo arquitectura 100% offline (cero CDNs externos) que centraliza correspondencia, talento humano, estructura organizativa, control de visitas QR y la Suite de Evaluación para la Auditoría OMI IMSAS.',
    architecturePoints: [
      'Autenticación híbrida passwordless/MFA (Cédula, WebAuthn, OTP y Active Directory multidominio) alineada con ISO/IEC 27001, con detección JIT de bajas AD y mapeo automático a gerencias.',
      'Suite de Auditoría OMI IMSAS (Resolución A.1211) con Data Room de 69 casillas SAQ, evidencias con integridad SHA-256, motor multi-cuestionario y vistas previas híbridas de documentos Office.',
      'Buzón ejecutivo de memorándums estilo Gmail, Organigrama Live recursivo, Talento Humano con Carnetización QR HMAC-SHA256 y consultas server-side optimizadas en PostgreSQL (/usuarios/datatable en 5.7 ms).',
    ],
    stack: [
      'PHP 8.5',
      'Laravel 13',
      'PostgreSQL',
      'Active Directory (LDAP)',
      'WebAuthn',
      'Livewire',
      'Tailwind CSS',
      'Vite (Zero-CDN)',
    ],
  },
  {
    id: 'digital-expedient-service',
    title: 'Digital Expedient Service',
    subtitle: 'Expediente Digital Único — Bóveda Criptográfica & Fuente Única de Verdad (SSOT)',
    category: 'arquitectura',
    categoryLabel: 'Arquitectura & APIs',
    featured: true,
    badgeLabel: 'Repositorio Privado · Demo bajo solicitud',
    highlightMetric: '65–80% ahorro en storage · Blind Index HMAC-SHA256',
    summary:
      'Microservicio soberano de alta concurrencia concebido como Fuente Única de Verdad (SSOT) para el expediente digital único bajo normas ISO 15489-1 / ISO 23081, modelo Zero-Trust y protección estricta de datos PII.',
    architecturePoints: [
      'Deduplicación física de binarios mediante firmas SHA-256 y cifrado en reposo AES-256-GCM sobre S3/MinIO, logrando ahorros del 65–80% en almacenamiento.',
      'Indexación ciega HMAC-SHA256 para búsquedas seguras sobre datos sensibles sin exponer texto plano, más autenticación dual (Sanctum M2M Bearer y 2FA OTP).',
      'Interoperabilidad Pub/Sub con Webhooks firmados (X-Signature) hacia Ávila Core, centro SIEM/SOC Nivel 4 con modal forense JSON, OpenAPI 3.0 y despliegue híbrido con Docker y PgBouncer.',
    ],
    stack: [
      'PHP 8.4',
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js v3',
      'PostgreSQL 16',
      'MinIO / S3',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'nexcore-gateway',
    title: 'NexCore Gateway — Orquestador de APIs',
    subtitle: 'API Gateway White-Label, Proxy Inverso Universal, Zero-Trust ACL y SOC en Tiempo Real',
    category: 'arquitectura',
    categoryLabel: 'Arquitectura & APIs',
    featured: true,
    badgeLabel: 'Repositorio Privado · Demo bajo solicitud',
    highlightMetric: 'White-Label · Proxy Universal + WAF Zero-Trust + PgBouncer',
    summary:
      'Plataforma comercial White-Label de API Gateway y Proxy Inverso Universal diseñada como punto único de gobierno en DMZ para unificar microservicios, bases de datos y APIs externas (RENAVE, SAIME 30M+ registros y SINEA) bajo configuración 100% parametrizada por entorno.',
    architecturePoints: [
      'Proxy Inverso Universal (/api/v1/proxy) con importador Drag-and-Drop y CLI de colecciones Postman v2.1 / OpenAPI 3.x sin escribir código, credenciales upstream cifradas en AES-256 y protección Anti-SSRF.',
      'Defensa Zero-Trust en 7 capas: WAF (SQLi/XSS/Path Traversal), JWT RFC 7519, listas blancas IP/CIDR, huella X-Client-MAC, firma HMAC-SHA256, Rate Limiting por consumidor, Kill-Switch DMZ y Motor de Decepción (Honeypots).',
      'Alto rendimiento SRE con PgBouncer (SCRAM-SHA-256 y monitor web en vivo), Circuit Breakers, Idempotency-Key SHA-256, telemetría asíncrona defer(), portal OpenAPI 3.1 (Scalar), alertas SOC en Telegram y CI en GitHub Actions.',
    ],
    stack: [
      'PHP 8.5',
      'Laravel 13',
      'React 19',
      'TypeScript',
      'Inertia.js',
      'PostgreSQL',
      'PgBouncer',
      'JWT / HMAC',
      'OpenAPI 3.1 (Scalar)',
      'GitHub Actions',
    ],
  },
  {
    id: 'cuadro-pos-erp',
    title: 'CUADRÓ POS & ERP Enterprise (v2.5)',
    subtitle: 'Mi Primer Proyecto SaaS — POS Multimoneda, Facturación Fiscal SENIAT y Multi-Tenant',
    category: 'saas',
    categoryLabel: 'SaaS & ERP',
    featured: true,
    badgeLabel: 'Repositorio Privado · Producto Comercial',
    highlightMetric: 'Primer SaaS Multi-Tenant · SENIAT 000102 + TuFiadito + KDS',
    summary:
      'Mi primer proyecto SaaS comercial diseñado y construido desde cero en PHP 8 MVC nativo y PostgreSQL (Zero-CDN y PWA instalable) para comercios minoristas, mayoristas y gastronomía en Venezuela y Latinoamérica.',
    architecturePoints: [
      'Arquitectura SaaS Multi-Tenant (TenantManager) con aislamiento estricto de bases de datos PostgreSQL por empresa, subdominios wildcard y panel de aprovisionamiento web/CLI.',
      'Caja POS multimoneda (USD, EUR, Bs BCV) con venta rápida por peso fraccional, explosión BOM de combos, módulo gastronómico con carta digital QR y pantalla de cocina (KDS).',
      'Facturación digital homologable SENIAT (Providencia 000102) cifrada con AES-256-GCM y cola offline, más motor financiero TuFiadito de créditos por cuotas, scoring crediticio y cobranza por WhatsApp.',
    ],
    stack: [
      'PHP 8.2+ (MVC Nativo)',
      'PostgreSQL 14–16',
      'JavaScript ES6+',
      'Tailwind CSS',
      'PWA Offline-First',
      'REST APIs',
      'AES-256-GCM',
    ],
  },
  {
    id: 'calculave',
    title: 'CalculaVE: Tasas y Porcentajes (v1.2.1)',
    subtitle: 'App Financiera Fintech para Android & PWA 100% Offline (Disponible en Pruebas de Google Play)',
    category: 'producto',
    categoryLabel: 'Web, Apps & Mobile',
    featured: true,
    repoUrl: 'https://github.com/eLerivero/calculave',
    liveUrl: 'https://play.google.com/apps/testing/com.elerivero.calculave',
    liveLabel: 'Probar en Google Play',
    highlightMetric: 'Repo Público · v1.2.1 Google Play Testing + USDT P2P',
    summary:
      'Aplicación financiera Fintech y PWA (com.elerivero.calculave) 100% offline-first para Venezuela: cálculo instantáneo de tasas BCV (USD/EUR), USDT Binance P2P (compra/venta y brecha cambiaria), descuentos, IVA (16%) e IGTF (3%), disponible en el programa de pruebas de Google Play.',
    architecturePoints: [
      'Rediseño Fintech minimalista (v1.2.1) con iconografía SVG, modo claro/oscuro Zero-FOUC, Edge-to-Edge nativo en Android 7–16 y calculadora USDT P2P compra/venta con brecha y ahorro real.',
      'Recibos en imagen PNG offline (HTML5 Canvas), envío directo a WhatsApp en 3 plantillas, copia en 1 toque para Pago Móvil/Binance P2P, guía interactiva de 5 pasos y caché inteligente con fallback.',
      'Integración nativa con Capacitor 7 (SDK 36), Google Play In-App Updates & In-App Review, AdMob v7 + UMP (RGPD) y hardening Android (CSP estricta, HTTPS network_security_config, ProGuard/R8 y allowBackup=false).',
    ],
    stack: [
      'JavaScript ES6+',
      'HTML5 Canvas / SVG',
      'PWA Offline-First',
      'Capacitor 7 (SDK 36)',
      'Google Play In-App Updates',
      'AdMob v7 / UMP',
    ],
  },
  {
    id: 'miportafolio-web',
    title: 'Portafolio Técnico, CV ATS & Catálogo Web',
    subtitle: 'Sitio Personal de Alto Rendimiento en Astro 7, Tailwind CSS v4 y Seguridad OWASP',
    category: 'producto',
    categoryLabel: 'Web, Apps & Mobile',
    featured: true,
    repoUrl: 'https://github.com/eLerivero/miportafolio',
    liveUrl: 'https://miportafolio-mu-three.vercel.app',
    liveLabel: 'Ver en vivo',
    highlightMetric: 'Astro 7 SSG · CV ATS Imprimible + Cabeceras OWASP/CSP',
    summary:
      'Portafolio profesional y hoja de vida compatible con sistemas ATS construido con generación estática (SSG), arquitectura Single Source of Truth en TypeScript, sección comercial de servicios/cotizador y blindaje de cabeceras de seguridad en Vercel.',
    architecturePoints: [
      'Capa de datos tipada en TypeScript que alimenta simultáneamente el portafolio (/), la hoja de vida ATS imprimible a PDF (/cv) y el catálogo de servicios a medida (/servicios).',
      'Soporte nativo Android e iOS (safe-area-inset, viewport-fit=cover, 100dvh, menú móvil accesible) y modo claro/oscuro sincronizado sin parpadeos (Zero-FOUC).',
      'Blindaje de producción en Vercel con Content-Security-Policy estricta, HSTS preload, X-Frame-Options DENY, datos estructurados JSON-LD y documentación completa en Obsidian.',
    ],
    stack: [
      'Astro 7',
      'TypeScript',
      'Tailwind CSS v4',
      'SEO JSON-LD',
      'OWASP / CSP',
      'Vercel CI/CD',
    ],
  },
  {
    id: 'sai-glpi',
    title: 'SAI — Sistema de Atención Integral (GLPI 12)',
    subtitle: 'Implementación Enterprise, Personalización ITIL y Hardening sobre Open Source GLPI',
    category: 'institucional',
    categoryLabel: 'Sector Marítimo & Institucional',
    featured: false,
    badgeLabel: 'Repositorio Privado · Implementación GLPI 12',
    highlightMetric: '43 Entidades INEA · 721 Usuarios LDAP + 49 Categorías ITIL',
    summary:
      'Implementación, configuración avanzada y adaptación institucional de GLPI 12 (software libre ITSM) como mesa de servicios oficial del INEA, enfocada en gobernanza omnicanal, automatización ITIL y endurecimiento de seguridad.',
    architecturePoints: [
      'Modelado organizacional de 43 entidades (18 Capitanías de Puerto y 22 Oficinas/Gerencias) con sincronización Active Directory LDAP, 59 reglas de autorización y migración de 721 usuarios.',
      'Diseño de catálogo oficial ITIL en 3 niveles (49 categorías) con auto-enrutamiento a grupos resolutores OTIC, creación de perfiles gerenciales y portal de autoservicio rediseñado.',
      'Desarrollo de módulos complementarios (carga masiva de inventario por Excel/CSV y censo de personal sin equipo asignado) y auditoría de seguridad (HTTPS, WAF Apache, parches BOLA/IDOR/XSS).',
    ],
    stack: [
      'GLPI 12 (Open Source)',
      'PHP 8.3+',
      'MariaDB / MySQL',
      'Active Directory (LDAP)',
      'ITIL / ITSM',
      'Apache / HTTPS',
      'CSS / JS Custom',
    ],
  },
];

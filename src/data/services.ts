export type ServiceCategory = 'sistemas' | 'ciberseguridad' | 'medida';

export interface WebPlan {
  id: string;
  badge: string;
  name: string;
  price: string;
  priceNote: string;
  highlighted?: boolean;
  description: string;
  features: string[];
  stackNote: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  subtitle: string;
  category: ServiceCategory;
  categoryLabel: string;
  targetAudience: string;
  deliveryModes: string[];
  summary: string;
  deliverables: string[];
  stack: string[];
  pricingNote: string;
}

export const webPlans: WebPlan[] = [
  {
    id: 'plan-landing-astro',
    badge: 'Más rápido',
    name: 'Landing Page Comercial',
    price: 'Desde $180',
    priceNote: 'USD · Pago único',
    description:
      'Ideal para emprendedores, profesionales o campañas que necesitan presencia inmediata, ultra rápida y lista para convertir clientes por WhatsApp.',
    features: [
      'Construida en Astro (velocidad máxima) o el stack que prefieras — sin lentitud ni plugins rotos',
      'Diseño 100% responsive para Android, iOS y escritorio + Modo Claro/Oscuro',
      'Botón directo a WhatsApp, correo y SEO técnico base',
      'Blindaje OWASP/CSP + HTTPS, despliegue y documentación de uso incluidos',
    ],
    stackNote: 'Astro · Tailwind CSS · HTML5 / Stack a elección',
  },
  {
    id: 'plan-web-corporativa',
    badge: 'Recomendado',
    name: 'Sitio Web Corporativo',
    price: 'Desde $380',
    priceNote: 'USD · Pago único',
    highlighted: true,
    description:
      'Pensado para empresas y marcas consolidadas que necesitan mostrar catálogo de servicios, autoridad, cotizador interactivo y posicionamiento en Google.',
    features: [
      'Hasta 8 secciones o páginas (Inicio, Servicios, Catálogo, Nosotros, Contacto)',
      'Cotizador interactivo conectado a WhatsApp y Correo + SEO JSON-LD',
      'Pruebas automatizadas y revisión de vulnerabilidades OWASP con IA',
      'Despliegue en Vercel, Cloudflare o tu servidor propio con SSL',
    ],
    stackNote: 'Astro · React · TypeScript · Laravel / Stack a elección',
  },
  {
    id: 'plan-web-administrable',
    badge: 'Empresarial',
    name: 'Web Administrable / Portal a Medida',
    price: 'Desde $750',
    priceNote: 'USD · Según alcance',
    description:
      'Olvídate de WordPress complicado e inseguro: creamos tu web a medida con administrador de contenido intuitivo, súper segura, robusta y escalable, con transferencia tecnológica y documentación completa.',
    features: [
      'Administrador de contenido hecho a tu medida (fácil de publicar, sin plugins vulnerables)',
      'Backend robusto en el lenguaje que elijas (PHP/Laravel, React, Java Spring Boot) + PostgreSQL/MySQL',
      'Testing web, pruebas de vulnerabilidades y fuerza bruta con IA + corrección de hallazgos',
      'Transferencia tecnológica, capacitación y documentación paso a paso de todo el sistema',
    ],
    stackNote: 'Laravel · React · TypeScript · PostgreSQL · Docker',
  },
];

export const securityPillars = [
  {
    code: 'IA + PENTESTING WEB',
    title: 'Testing Web y Pruebas de Fuerza Bruta con IA',
    description:
      'Ejecutamos pruebas autorizadas de vulnerabilidades (SQLi, XSS, BOLA/IDOR, CSRF) y simulaciones controladas de fuerza bruta asistidas con IA local privada (Ollama) para detectar fallos reales antes de que los explote un atacante.',
  },
  {
    code: 'INFORME + CORRECCIÓN',
    title: 'No Solo Reportamos: Corregimos Todo',
    description:
      'Entregamos un informe ejecutivo y técnico claro, pero además aplicamos las correcciones directo en tu código y servidor (Rate Limiting, WAF, CSP/HSTS, cifrado y hardening) y validamos con pruebas automatizadas.',
  },
  {
    code: 'DOC + TRANSFERENCIA',
    title: 'Documentación Paso a Paso y Transferencia',
    description:
      'Recibes la documentación completa y el procedimiento paso a paso de todo lo realizado, más transferencia tecnológica para que tú y tu equipo tengan autonomía total sobre tu plataforma.',
  },
];

export const serviceCategories: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos los Sistemas' },
  { id: 'sistemas', label: 'Sistemas Listos para Implementar' },
  { id: 'ciberseguridad', label: 'Ciberseguridad, APIs & ITSM' },
  { id: 'medida', label: 'Proyectos 100% a Medida' },
];

export const serviceOfferings: ServiceOffering[] = [
  {
    id: 'proyecto-a-medida-libre',
    title: 'Tu Proyecto Web o Sistema 100% a Medida',
    subtitle: 'No te limites a este catálogo: construimos exactamente lo que tu empresa necesita',
    category: 'medida',
    categoryLabel: '100% a Medida',
    targetAudience: 'Empresas, startups, comercios e instituciones con requerimientos propios',
    deliveryModes: ['Stack a Tu Elección', 'Llave en Mano', 'Escalable y Seguro'],
    summary:
      'Si tu negocio necesita un CRM, ERP, portal de clientes, reservas, facturación, integración con SAP/APIs o plataforma SaaS desde cero, lo diseñamos y construimos a medida en el lenguaje que prefieras, con testing y ciberseguridad asistidos por IA.',
    deliverables: [
      'Levantamiento de requerimientos, arquitectura limpia y cronograma por hitos claros.',
      'Desarrollo Full Stack en PHP/Laravel, React/TypeScript, Astro, Java Spring Boot o el stack requerido.',
      'Pruebas automatizadas, auditoría de vulnerabilidades OWASP con IA y despliegue productivo.',
    ],
    stack: ['Astro', 'PHP / Laravel', 'React / TypeScript', 'Java Spring Boot', 'PostgreSQL / MySQL', 'Docker'],
    pricingNote: 'Presupuesto adaptado a tu alcance',
  },
  {
    id: 'ciberseguridad-testing-ia',
    title: 'Testing de Páginas Web, Pruebas de Fuerza Bruta con IA y Remediación',
    subtitle: 'Informe de Vulnerabilidades + Corrección Real + Documentación Paso a Paso',
    category: 'ciberseguridad',
    categoryLabel: 'Ciberseguridad & IA',
    targetAudience: 'Empresas con páginas web, tiendas o sistemas en producción que buscan blindarse',
    deliveryModes: ['Testing Web & Fuerza Bruta IA', 'Corrección de Vulnerabilidades', 'Documentación Paso a Paso'],
    summary:
      'Evaluamos tus páginas web y sistemas mediante pruebas autorizadas de vulnerabilidades (OWASP Top 10: SQLi, XSS, BOLA/IDOR, fuga de datos) y simulaciones controladas de fuerza bruta asistidas con IA privada. No te dejamos solo con un reporte: corregimos las vulnerabilidades y te entregamos el procedimiento documentado paso a paso.',
    deliverables: [
      'Informe técnico y ejecutivo de vulnerabilidades encontradas con evidencias y nivel de riesgo.',
      'Remediación completa: parches de código, Rate Limiting anti fuerza bruta, WAF, CSP/HSTS y hardening SSL.',
      'Documentación detallada paso a paso de lo ejecutado + transferencia tecnológica y pruebas de verificación.',
    ],
    stack: ['OWASP Top 10', 'IA Local (Ollama)', 'Pruebas Fuerza Bruta', 'WAF / CSP / Rate Limit', 'Pest / PHPUnit'],
    pricingNote: 'Informe + Corrección + Documentación',
  },
  {
    id: 'cuadro-pos-erp',
    title: 'CUADRÓ POS & ERP Enterprise',
    subtitle: 'Sistema POS Multimoneda, Inventario, Carta QR / KDS y Facturación Fiscal',
    category: 'sistemas',
    categoryLabel: 'Sistema Listo',
    targetAudience: 'Comercios, bodegones, farmacias, ferreterías y restaurantes',
    deliveryModes: ['Instalación Local (LAN)', 'Nube SaaS Multi-Tenant', 'Personalización'],
    summary:
      'Plataforma comercial completa con caja POS multimoneda (USD, EUR, Bs BCV), inventario fraccionado, combos BOM, módulo gastronómico con carta digital QR y pantalla de cocina (KDS), motor de créditos TuFiadito y facturación fiscal SENIAT 000102.',
    deliverables: [
      'Despliegue configurado con tu marca, monedas, impresoras térmicas 58/80mm y catálogo inicial.',
      'Facturación fiscal homologable SENIAT con cifrado AES-256-GCM y operación offline-first.',
      'Capacitación al personal y soporte de puesta en marcha.',
    ],
    stack: ['PHP 8+', 'PostgreSQL', 'Tailwind CSS', 'REST APIs', 'AES-256-GCM'],
    pricingNote: 'Cotización según sucursales y módulos',
  },
  {
    id: 'nexcore-gateway',
    title: 'NexCore Gateway (White-Label)',
    subtitle: 'Orquestador de APIs, Proxy Inverso Universal, WAF Zero-Trust y Monitor SOC',
    category: 'ciberseguridad',
    categoryLabel: 'APIs & Ciberseguridad',
    targetAudience: 'Empresas e instituciones que exponen o integran múltiples APIs críticas',
    deliveryModes: ['Licencia White-Label', 'Despliegue DMZ', 'Integración de Microservicios'],
    summary:
      'Punto único de gobierno en zona DMZ con marca propia: importa colecciones Postman/OpenAPI sin escribir código, blinda con WAF en 7 capas (IP/CIDR, MAC, HMAC, Honeypots), escala con PgBouncer y envía alertas SOC en tiempo real.',
    deliverables: [
      'Despliegue White-Label con tu branding, dominio DNS, SSL y consola React 19 en tiempo real.',
      'Configuración de PgBouncer SCRAM-SHA-256, matriz ACL por consumidor y portal OpenAPI 3.1 (Scalar).',
      'Alertas SOC automatizadas en Telegram y documentación técnica completa.',
    ],
    stack: ['Laravel 13', 'React 19', 'TypeScript', 'PostgreSQL', 'PgBouncer', 'OpenAPI 3.1'],
    pricingNote: 'Cotización por licencia + implementación',
  },
  {
    id: 'expediente-digital-ssot',
    title: 'Bóveda de Expediente Digital Único (SSOT)',
    subtitle: 'Custodia Criptográfica Zero-Trust con Deduplicación SHA-256 y Cumplimiento ISO',
    category: 'ciberseguridad',
    categoryLabel: 'Ciberseguridad & Datos',
    targetAudience: 'Organizaciones con alto volumen documental y requisitos estrictos de privacidad',
    deliveryModes: ['Despliegue Docker On-Premise', 'Nube S3 / MinIO', 'Integración API / Webhooks'],
    summary:
      'Microservicio soberano para centralizar documentos digitales con 65–80% de ahorro en almacenamiento mediante deduplicación física SHA-256, cifrado AES-256-GCM en S3/MinIO, búsquedas seguras Blind Index HMAC-SHA256 y centro SIEM/SOC.',
    deliverables: [
      'Instalación en Docker con PostgreSQL 16, Redis y almacenamiento S3/MinIO cifrado.',
      'Integración vía API REST (Sanctum M2M) y Webhooks Pub/Sub firmados con tus sistemas actuales.',
      'Manual operativo, plan de contingencia y transferencia técnica.',
    ],
    stack: ['Laravel 13', 'React 19', 'PostgreSQL 16', 'MinIO / S3', 'Redis', 'Docker'],
    pricingNote: 'Cotización según volumen e integraciones',
  },
  {
    id: 'plataforma-flujos-inspecciones',
    title: 'Plataforma de Flujos BPM & Inspecciones',
    subtitle: 'Gestión de Trámites, Inspecciones Técnicas y Expedientes con Motor FSM',
    category: 'sistemas',
    categoryLabel: 'Sistema Adaptable',
    targetAudience: 'Empresas de logística, certificaciones, operaciones en campo y organismos reguladores',
    deliveryModes: ['Adaptación Modular', 'On-Premise / Cloud', 'Integración API'],
    summary:
      'Digitaliza solicitudes, inspecciones, aprobaciones multinivel y certificaciones con motor de estados finitos (FSM), roles granulares RBAC, auditoría inmutable y notificaciones en tiempo real.',
    deliverables: [
      'Modelado de tus flujos de negocio, formularios técnicos, escalas de evaluación y permisos RBAC.',
      'Notificaciones en tiempo real con Laravel Reverb y trazabilidad forense por usuario.',
      'Pruebas automatizadas con Pest PHP y despliegue productivo.',
    ],
    stack: ['PHP 8.5', 'Laravel 13', 'Laravel Reverb', 'PostgreSQL', 'Alpine.js', 'Tailwind CSS'],
    pricingNote: 'Cotización según flujos y módulos',
  },
  {
    id: 'intranet-corporativa-offline',
    title: 'Intranet Corporativa Zero-CDN & Talento Humano',
    subtitle: 'Correspondencia Interna, Organigrama, Carnetización QR y Portales de Auditoría',
    category: 'sistemas',
    categoryLabel: 'Sistema Adaptable',
    targetAudience: 'Medianas y grandes empresas o instituciones con requisitos estrictos de red interna',
    deliveryModes: ['100% Offline (Zero-CDN)', 'Integración Active Directory / LDAP', 'Módulos a Medida'],
    summary:
      'Plataforma interna diseñada para operar sin dependencias externas, con autenticación híbrida (Active Directory, WebAuthn, OTP), buzón de correspondencia, organigrama vivo, carnetización QR HMAC-SHA256 y motor multi-cuestionario.',
    deliverables: [
      'Integración con Directorio Activo (LDAP) y matriz de roles y permisos corporativos.',
      'Selección modular: Correspondencia, Talento Humano + Carnet QR, Visitas o Auditorías.',
      'Optimización de rendimiento en PostgreSQL y capacitación a tu equipo TI.',
    ],
    stack: ['PHP 8.5', 'Laravel 13', 'PostgreSQL', 'Active Directory (LDAP)', 'WebAuthn', 'Livewire'],
    pricingNote: 'Cotización por módulos seleccionados',
  },
  {
    id: 'implementacion-sai-glpi',
    title: 'Mesa de Servicios ITSM / ITIL con GLPI 12',
    subtitle: 'Implementación Enterprise, LDAP, Catálogo ITIL e Inventario sobre Software Libre',
    category: 'ciberseguridad',
    categoryLabel: 'Implementación ITSM',
    targetAudience: 'Departamentos de TI y empresas que necesitan ordenar soporte técnico e inventario',
    deliveryModes: ['Llave en Mano', 'Migración & Hardening', 'Módulos Personalizados'],
    summary:
      'Implementación profesional sobre GLPI 12 (open source, sin licencias por agente): estructura de sedes/entidades, sincronización LDAP, catálogo ITIL con auto-enrutamiento, carga masiva de inventario y endurecimiento de seguridad.',
    deliverables: [
      'Instalación productiva en Linux/Apache con HTTPS, entidades y perfiles gerenciales.',
      'Catálogo de categorías ITIL, SLAs, portal de autoservicio y módulos de inventario/censo.',
      'Hardening de seguridad, respaldos automatizados y capacitación al equipo de soporte.',
    ],
    stack: ['GLPI 12 (Open Source)', 'PHP 8.3+', 'MariaDB / MySQL', 'LDAP', 'ITIL', 'Apache / SSL'],
    pricingNote: 'Implementación llave en mano (sin licencia por usuario)',
  },
];

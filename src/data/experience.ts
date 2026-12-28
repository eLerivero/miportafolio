export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
  achievements: string[];
  atsAchievements?: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: 'Sector Marítimo (INEA) & Consultoría de Sistemas Empresariales',
    location: 'Caracas, Venezuela',
    role: 'Jefe de División de Administración de Sistemas de Información & Comunicación | Líder de Desarrollo Full Stack',
    period: 'Enero 2021 – Presente',
    summary:
      'Liderazgo técnico, arquitectura y desarrollo end-to-end de plataformas operativas, de certificación marítima e interoperabilidad de comercio exterior.',
    achievements: [
      'Plataforma de Inspecciones Navales y Portal Único (Ávila Core — PHP 8.5 / Laravel 13 / PostgreSQL): Lideré el diseño y desarrollo full stack del sistema de inspecciones navales en Venezuela (escalas SARC, catálogos SOLAS/RENAVE/SINEA), motor de flujos DocsFlow FSM, notificaciones en tiempo real con Laravel Reverb e integración con el Expediente Digital Único (SSOT).',
      'Intranet Institucional & Suite de Auditoría OMI IMSAS (IntraINEA — Laravel 13 / AD Multidominio / Zero-CDN): Arquitecté la plataforma corporativa 100% offline con autenticación híbrida passwordless (WebAuthn, OTP y Active Directory ISO 27001), Data Room IMSAS de 69 casillas SAQ con integridad SHA-256, buzón de memorándums, carnetización QR HMAC-SHA256 y consultas optimizadas en PostgreSQL (5.7 ms).',
      'Orquestador API Gateway DMZ (NexCore Gateway) & Expediente Digital Único SSOT (Laravel 13 / React 19 / PgBouncer / S3): Diseñé NexCore Gateway, plataforma White-Label con Proxy Inverso Universal, importador Postman/OpenAPI, WAF Zero-Trust, Circuit Breakers, PgBouncer SCRAM-SHA-256 y alertas SOC en Telegram para interoperar RENAVE/SAIME/SINEA, junto a la bóveda criptográfica SSOT con deduplicación SHA-256 y Blind Index HMAC-SHA256.',
      'Integración de Comercio Exterior y Ventanilla Única (Java Spring Boot / SOAP / UNCTAD / SAP): Diseñé e integré servicios web SOAP y RESTful bajo el ecosistema Asyhub de la UNCTAD conectados con sistemas corporativos SAP para servicios portuarios, avisos de arribo, alícuotas, pilotaje, remolque y atraque.',
      'Implementación ITSM/ITIL con GLPI 12 (SAI) & Optimización de Datos: Implementé y endurecí GLPI 12 para 43 entidades institucionales y 721 usuarios sincronizados vía LDAP con catálogo ITIL de 49 categorías y módulos a medida; además ejecuté auditorías de rendimiento en PostgreSQL/MySQL reduciendo hasta en un 40% la latencia de consultas.',
    ],
    atsAchievements: [
      'Lideré el diseño y desarrollo de Ávila Core (PHP 8.5, Laravel 13, PostgreSQL) para inspecciones navales en Venezuela (escalas SARC, catálogos SOLAS/RENAVE/SINEA), motor DocsFlow FSM y notificaciones en tiempo real con Laravel Reverb.',
      'Arquitecté IntraINEA, intranet corporativa 100% Zero-CDN con autenticación híbrida (WebAuthn, OTP y Active Directory ISO 27001), Suite de Auditoría OMI IMSAS (69 casillas SAQ con SHA-256) y consultas PostgreSQL optimizadas a 5.7 ms.',
      'Diseñé NexCore Gateway, plataforma White-Label de API Gateway DMZ y Proxy Inverso Universal (WAF Zero-Trust, Circuit Breakers, PgBouncer SCRAM-SHA-256) para interoperar RENAVE, SAIME (30M+ registros) y SINEA, además de la bóveda Expediente Digital Único SSOT (65-80% de ahorro en storage).',
      'Integré servicios web SOAP y RESTful con Java Spring Boot, SAP y el ecosistema Asyhub de la UNCTAD para operaciones portuarias, avisos de arribo, alícuotas, pilotaje y atraque.',
      'Implementé y endurecí GLPI 12 (SAI) para 43 entidades y 721 usuarios LDAP con catálogo ITIL de 49 categorías, y ejecuté tuning SQL en PostgreSQL/MySQL reduciendo hasta en 40% la latencia de consultas.',
    ],
    technologies: [
      'PHP 8.5',
      'Laravel 13',
      'React 19 / TypeScript',
      'Java Spring Boot',
      'PostgreSQL / PgBouncer',
      'SOAP / SAP / REST',
      'Active Directory / LDAP',
      'GLPI 12 (ITIL)',
      'Docker & Nginx',
    ],
  },
  {
    company: 'Pirámide Seguros',
    location: 'Caracas, Venezuela',
    role: 'Especialista en Soporte Técnico y Continuidad Operativa',
    period: 'Marzo 2019 – Enero 2021',
    summary:
      'Aseguramiento de continuidad operativa, infraestructura de estaciones de trabajo y gestión de acuerdos de nivel de servicio (SLAs).',
    achievements: [
      'Diagnostiqué y resolví incidentes críticos de software, red y hardware para estaciones de trabajo corporativas, manteniendo una disponibilidad operativa superior al 98%.',
      'Gestioné el ciclo de vida de tickets y solicitudes de soporte mediante plataformas de helpdesk empresarial, cumpliendo consistentemente los SLAs.',
      'Coordiné con equipos interdisciplinarios la migración e instalación de software corporativo e impartí capacitaciones técnicas al personal.',
    ],
    atsAchievements: [
      'Resolví incidentes críticos de software, red y hardware en estaciones corporativas, sosteniendo una disponibilidad operativa superior al 98%.',
      'Gestioné tickets en helpdesk empresarial cumpliendo consistentemente los SLAs y lideré capacitaciones técnicas en migraciones de software.',
    ],
    technologies: ['Helpdesk / SLAs', 'Redes & Soporte L2', 'Linux / Windows', 'Continuidad Operativa'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Técnico Superior Universitario (TSU) en Informática',
    institution: 'Instituto Universitario de Mercadotecnia (ISUM)',
    location: 'Caracas, Venezuela',
    period: '2015 – 2018',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Programación Web Avanzada (Java, JavaScript, Vue.js, Maven, Git)',
    issuer: 'Asyhub',
  },
  {
    title: 'Consultoría SAP BASIS (Gestión de mandantes, roles, perfiles y administración)',
    issuer: 'Consultotal',
  },
  {
    title: 'Fundamentos de Arquitectura y Desarrollo de Software',
    issuer: 'Open Bootcamp',
  },
];

export const languages: LanguageItem[] = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Técnico (lectura de documentación técnica y APIs)' },
];

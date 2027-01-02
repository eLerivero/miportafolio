export interface ProfileMetric {
  value: string;
  label: string;
  detail: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  subheadline: string;
  summary: string;
  atsSummary: string;
  location: string;
  availability: string;
  phone: string;
  phoneHref: string;
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  metrics: ProfileMetric[];
  coreStack: string[];
}

export const profile: Profile = {
  name: 'Luis David Rivero Carmona',
  shortName: 'Luis Rivero',
  role: 'Desarrollador Full Stack | Jefe de División de Administración de Sistemas de Información & Comunicación | Líder de Desarrollo',
  headline: 'Arquitectura Backend robusta, interfaces modernas y datos optimizados para sistemas de misión crítica.',
  subheadline:
    'Desarrollador Full Stack y Líder de Desarrollo con más de 5 años diseñando y escalando plataformas empresariales, API Gateways DMZ, microservicios criptográficos, SaaS Multi-Tenant y apps móviles en PHP (Laravel), React/TypeScript, Java Spring Boot y PostgreSQL.',
  summary:
    'Desarrollador Full Stack y actual Jefe de División de Administración de Sistemas de Información & Comunicación y Líder de Desarrollo en el sector marítimo, con más de 5 años de experiencia diseñando, desarrollando y escalando sistemas de misión crítica para el sector marítimo, logístico, corporativo y comercial. Especializado en arquitectura backend con PHP 8.5 (Laravel 10–13), Java Spring Boot (SOAP/SAP/UNCTAD), interfaces modernas con React 19/TypeScript e Inertia.js, y optimización avanzada de PostgreSQL y PgBouncer (reducciones de hasta 40% en latencia y consultas en 5.7 ms). Experiencia comprobada en plataformas de inspecciones navales (Ávila Core), intranets Zero-CDN y auditoría OMI IMSAS (IntraINEA), bóvedas criptográficas SSOT Zero-Trust (SHA-256 / AES-256-GCM / HMAC), API Gateways White-Label con Proxy Universal (NexCore Gateway), implementación enterprise de GLPI 12 (ITIL/LDAP), desarrollo de SaaS Multi-Tenant POS/ERP (CUADRÓ) y publicación de apps móviles Android/PWA (CalculaVE en revisión de producción en Google Play).',
  atsSummary:
    'Desarrollador Full Stack y Líder de Desarrollo con más de 5 años de experiencia diseñando y escalando sistemas de misión crítica para el sector marítimo, logístico y comercial. Especializado en PHP 8.5 (Laravel 10–13), React 19, TypeScript, Java Spring Boot (SOAP/SAP/UNCTAD) y optimización avanzada de PostgreSQL y PgBouncer (hasta 40% menos latencia y consultas en 5.7 ms). Experiencia comprobada liderando arquitecturas Zero-Trust, API Gateways DMZ, plataformas SaaS Multi-Tenant, apps móviles Android/PWA e implementaciones ITSM con GLPI 12.',
  location: 'Caracas, Venezuela (Disponible Remoto)',
  availability: 'Disponible para roles Full Stack | Senior | Backend & Consultoría',
  phone: '+58 412-9609814',
  phoneHref: 'tel:+584129609814',
  email: 'elerivero07@gmail.com',
  github: 'https://github.com/eLerivero',
  githubHandle: '@eLerivero',
  linkedin: 'https://www.linkedin.com/in/luis-rivero-b88603241/',
  metrics: [
    {
      value: '+5 años',
      label: 'Experiencia Full Stack',
      detail: 'Sistemas corporativos, logísticos y marítimos',
    },
    {
      value: '-40%',
      label: 'Latencia PostgreSQL',
      detail: 'Indexación B-Tree/GIN, JSONB y tuning SQL',
    },
    {
      value: '65–80%',
      label: 'Ahorro en Storage',
      detail: 'Deduplicación SHA-256 Zero-Trust en S3/MinIO',
    },
    {
      value: '30M+',
      label: 'Registros Interoperados',
      detail: 'NexCore Gateway DMZ (RENAVE, SAIME, SINEA) con PgBouncer',
    },
  ],
  coreStack: [
    'PHP 8.5',
    'Laravel 10–13',
    'PostgreSQL',
    'React 19',
    'TypeScript',
    'Java Spring Boot',
    'Docker',
    'IA (Antigravity / Ollama)',
  ],
};

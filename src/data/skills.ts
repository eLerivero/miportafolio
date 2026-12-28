export interface SkillGroup {
  category: string;
  atsLabel: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Lenguajes de Programación',
    atsLabel: 'Lenguajes de Programación',
    items: ['PHP 8.2–8.5', 'Java (Spring Boot)', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks, Frontend & Mobile',
    atsLabel: 'Frameworks, Frontend & Mobile',
    items: [
      'Laravel (10–13)',
      'Symfony',
      'Spring Boot',
      'React 19',
      'Inertia.js v3',
      'Astro',
      'Livewire',
      'Alpine.js',
      'Tailwind CSS v4',
      'Capacitor 7 (Android) & PWA',
    ],
  },
  {
    category: 'Bases de Datos & Optimización',
    atsLabel: 'Bases de Datos y Optimización',
    items: [
      'PostgreSQL 14–16 (Multi-esquema & Tuning)',
      'PgBouncer (Transaction Pooling / SCRAM-SHA-256)',
      'Indexación B-Tree / GIN & JSONB',
      'MySQL / MariaDB',
      'Redis',
      'MinIO / AWS S3',
    ],
  },
  {
    category: 'Arquitectura, Seguridad & APIs',
    atsLabel: 'Arquitectura, Seguridad & APIs',
    items: [
      'API Gateway DMZ & Circuit Breakers',
      'RESTful APIs (OpenAPI 3.1) & SOAP (SAP/UNCTAD)',
      'Zero-Trust, Blind Index HMAC-SHA256 & AES-256-GCM',
      'Multi-Tenant SaaS & Microservicios SSOT',
      'OAuth2 / JWT / Sanctum / WebAuthn / LDAP',
      'Laravel Reverb (WebSockets) & Pub/Sub Webhooks',
    ],
  },
  {
    category: 'IA en Desarrollo, DevOps & Herramientas',
    atsLabel: 'IA en Desarrollo, DevOps y Herramientas',
    items: [
      'Google Antigravity',
      'Cursor',
      'Laravel Boost',
      'Ollama (LLMs Locales & Auditoría AppSec)',
      'Git & GitHub',
      'Docker & Docker Compose',
      'Nginx & Apache (SSL/WAF)',
      'Linux',
      'GLPI 12 (ITSM / ITIL)',
      'Pest PHP 4 & PHPUnit',
      'CI/CD & Observabilidad SOC/SIEM',
    ],
  },
  {
    category: 'Metodologías & Dominios',
    atsLabel: 'Metodologías & Dominios',
    items: [
      'AI-Assisted Engineering & Code Reviews',
      'Agile / Scrum',
      'Clean Code & Auditoría AppSec (OWASP)',
      'Inspecciones Navales & Auditoría OMI IMSAS',
      'Ventanilla Única Marítima',
      'Motores BPM / FSM',
      'POS, ERP & Facturación Fiscal SENIAT',
    ],
  },
];

---
title: "06 - Catálogo de Proyectos Integrados"
tags:
  - proyectos
  - portafolio
  - arquitectura
  - inea
  - saas
  - mobile
created: 2026-12-24
---

# 06 - Catálogo de Proyectos Integrados

← Anterior: [[05 - Pagina CV ATS y Estilos de Impresion]] | Volver a [[00 - Inicio (MOC)]]

---

## Visión General

El portafolio (`https://github.com/eLerivero/miportafolio`) presenta **7 casos de estudio técnicos** organizados en **4 categorías filtrables** (`Sector Marítimo & Institucional`, `Arquitectura & APIs`, `SaaS & ERP` y `Apps & Mobile`). Los 6 marcados con `featured: true` se incluyen automáticamente en la hoja de vida ATS (`/cv`).

```mermaid
flowchart LR
    P["src/data/projects.ts (7 Proyectos)"] --> C1["Sector Marítimo & Institucional"]
    P --> C2["Arquitectura & APIs"]
    P --> C3["SaaS & ERP"]
    P --> C4["Apps & Mobile"]

    C1 --> P1["Ávila Core (Inspecciones Navales)"]
    C1 --> P2["IntraINEA (Intranet + OMI IMSAS)"]
    C1 --> P3["SAI (Implementación GLPI 12)"]

    C2 --> P4["Digital Expedient Service (SSOT)"]
    C2 --> P5["NexCore Gateway (API Gateway)"]

    C3 --> P7["CUADRÓ POS & ERP (Primer SaaS)"]
    C4 --> P8["CalculaVE (Primera App Google Play)"]
```

---

## Detalle de los Proyectos Analizados e Integrados

| # | Proyecto | Categoría | Estado / Enlace | Destacado Técnico |
| --- | --- | --- | --- | --- |
| 1 | **Ávila Core — Inspecciones Navales** | Institucional | [GitHub](https://github.com/eLerivero/avila-core) | PHP 8.5, Laravel 13, escalas SARC (`FMT-INEA-SARC-001`), DocsFlow FSM, Laravel Reverb, catálogos SOLAS/RENAVE/SINEA, integración SSOT. |
| 2 | **IntraINEA — Intranet & OMI IMSAS** | Institucional | Sistema Institucional INEA | 100% Zero-CDN, AD multidominio + WebAuthn/OTP (ISO 27001), Suite OMI IMSAS (69 SAQ con SHA-256), carnetización QR HMAC-SHA256, `/usuarios/datatable` en 5.7 ms. |
| 3 | **Digital Expedient Service** | Arquitectura & APIs | [GitHub](https://github.com/eLerivero/digital-expedient-service) | Expediente Digital Único SSOT (ISO 15489-1), deduplicación SHA-256 (65–80% ahorro), AES-256-GCM en S3/MinIO, Blind Index HMAC-SHA256, SOC/SIEM Nivel 4. |
| 4 | **NexCore Gateway — Orquestador de APIs** | Arquitectura & APIs | [GitHub](https://github.com/eLerivero/NexCore) | API Gateway White-Label y Proxy Inverso Universal (importador Postman/OpenAPI sin código), WAF Zero-Trust en 7 capas (IP/CIDR, X-Client-MAC, HMAC-SHA256, Anti-SSRF, Honeypots), PgBouncer SCRAM-SHA-256, Circuit Breakers, OpenAPI 3.1 (Scalar) y alertas SOC en Telegram. |
| 5 | **CUADRÓ POS & ERP Enterprise (v2.5)** | SaaS & ERP | [GitHub](https://github.com/eLerivero/cuadro) | **Primer proyecto SaaS comercial**: PHP 8 MVC nativo + PostgreSQL Multi-Tenant (`TenantManager`), POS multimoneda, Carta QR/KDS, facturación SENIAT 000102 (AES-256-GCM) y motor de créditos TuFiadito. |
| 6 | **CalculaVE: Tasas y Porcentajes (v1.2.1)** | Apps & Mobile | [GitHub](https://github.com/eLerivero/calculave) · [Google Play Testing](https://play.google.com/apps/testing/com.elerivero.calculave) | App Fintech Android & PWA (`com.elerivero.calculave`), Capacitor 7 (SDK 36), USDT P2P compra/venta y brecha cambiaria, recibos PNG offline, WhatsApp share, Google Play In-App Updates & Review, AdMob v7 + UMP y hardening Android. |
| 7 | **SAI — Sistema de Atención Integral** | Institucional | Implementación Open Source · GLPI 12 | Implementación y adaptación sobre software libre GLPI 12: 43 entidades INEA, 721 usuarios LDAP (59 reglas), 49 categorías ITIL, módulos de inventario masivo/censo y hardening de seguridad. |

---

## Consideración de Seguridad Aplicada

> [!important] Higiene de Información Pública
> Ninguna nota del portafolio ni archivo en `src/data/` expone direcciones IP privadas, credenciales, usuarios internos de servidores ni rutas de infraestructura corporativa. Solo se publican arquitecturas, tecnologías, métricas y repositorios públicos de GitHub.

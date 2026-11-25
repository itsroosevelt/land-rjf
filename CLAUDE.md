# CLAUDE.md

Guía para Claude Code (claude.ai/code) al trabajar en este repositorio.

## Qué es este proyecto

**land-rjf** es el sitio web de la **marca personal de Roosevelt Joseph Flores**.

El punto de partida es el código y el contenido del sitio de **Luxor Intelligence** (`land-luxor-intelligence`), que se copió aquí como base. Gran parte de ese contenido (Luxor, LXR/XLS/USDX, preventa, ecosistema) se reutiliza y se irá adaptando a la marca personal. Al hacer cambios:
- La marca principal del sitio es **Roosevelt Joseph Flores**. Luxor Intelligence y sus productos aparecen como empresas/proyectos de su ecosistema, no como la marca del sitio.
- No reintroducir referencias a **Udreamms** (proyecto antiguo, retirado de este repo).
- Lo que siga diciendo "Luxor Intelligence" como marca principal (Navbar, metadatos, schema SEO, textos de `messages/`) está pendiente de adaptar.

## Stack

- **Next.js 15** (App Router), **React 19**, TypeScript, **Tailwind CSS v4**, framer-motion, recharts, lucide-react.
- **i18n**: `next-intl`. Locales activos: `en` (por defecto) y `es` (`i18n/routing.ts`). Todas las rutas van bajo `app/[locale]/`. En `messages/` hay archivos para de/fr/ja/pt/ru/zh, pero están incompletos y no están activos.
- **Solana** (se mantiene): wallet adapter (`components/providers/WalletContextProvider.tsx`), `@coral-xyz/anchor`, Solana Actions/Blinks (`components/home/BlinkComponent.tsx`, cabeceras CORS en `next.config.mjs`). IDL del programa en `lib/idl/excelsior.json`. Program ID: `9d7SeR8Njzh32piG1HBxNR33VJJYVroubsQKKjkBjmfv`.
- **Despliegue**: Vercel (`vercel.json`). Imágenes remotas permitidas: GitHub, Cloudinary, Firebase Storage.

## Comandos

```bash
npm run build     # Build de producción (postbuild genera el sitemap: scripts/generate-sitemap.mjs)
npm run lint      # ESLint
```

Desarrollo: no arrancar `npm run dev` a mano; usar el servidor común (`servidor land-rjf`, ver CLAUDE.md global). git y npm con `sudo -u itsroosevelt_`.

## Estructura

| Ruta | Contenido |
|------|-----------|
| `app/[locale]/page.tsx` | Inicio (secciones de `components/home/`) |
| `app/[locale]/team`, `careers`, `community`, `donate`, `roadmap`, `integrations` | Páginas institucionales |
| `app/[locale]/luxor`, `excelsior`, `stablecoin`, `luxor-pay`, `intelligent-glasses`, `lux-origin` | Productos / tokens del ecosistema |
| `app/[locale]/presale`, `private-sale` (con `sections/`) | Venta de tokens |
| `app/[locale]/privacy`, `terms`, `data-deletion` | Páginas legales (`components/legal/LegalPage.tsx`) |
| `components/layout/` | `Navbar.tsx`, `Footer.tsx` |
| `lib/` | `jobs-data.ts`, `social-links.tsx`, `team-slugs.ts`, IDL |
| `docs/` | Guías de despliegue (Vercel, Firebase/GCP, variables de entorno) heredadas del sitio base |

## Ecosistema (referencias heredadas que se mantienen)

- **Roosevelt Super Intelligence (SI)** — `itsroosevelt.com`. Usar siempre "Super Intelligence (SI)", nunca "Artificial Intelligence"/"AI" para el producto.
- **Luxor Intelligence** — `https://www.luxorintelligence.com` (dominio canónico con `www`; `byluxor.com` es antiguo, no usar).
- **Royalty** — `itsroyalty.us` · **Sterling** — `itssterling.com` · **Por Mi** — `itspormi.com`.
- Tokens: **LXR** (utilidad, activo), **XLS** (gobernanza RWA, bloqueado hasta voto DAO + multisig), **USDX** (stablecoin, bloqueado hasta condiciones de reserva). No presentar XLS/USDX como activos.
- Correos de Luxor: `support@`, `legal@`, `business@`, `careers@luxorintelligence.com` (no usar `sales@`). `roosevelt@luxorintelligence.com` solo en secciones de preventa.

## Pendientes conocidos

- Definir dominio y correos propios de la marca personal.
- Adaptar marca, metadatos y schema SEO (`app/[locale]/page.tsx` aún dice "By Luxor" / `github.com/byluxor`; también `integrations/[id]/page.tsx`).
- Los videos del Hero, Showcase y Architecture están alojados en el bucket de Firebase `udreamms-platform-1`: hay que moverlos a un almacenamiento propio y cambiar las URLs.
- Páginas legales: texto generado con IA, sin revisión legal (ver `land-rai/docs/legal-review.md`); hoy hablan de Luxor Intelligence LLC. Hay Google Analytics (gtag) en `app/[locale]/layout.tsx`: falta aviso de cookies/consentimiento para EEE/Reino Unido.

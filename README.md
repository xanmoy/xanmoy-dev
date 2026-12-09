# xanmoy.dev — Engineering Portfolio

[![Website](https://img.shields.io/badge/website-xanmoy.dev-16392b)](https://www.xanmoy.dev/)
![Next.js](https://img.shields.io/badge/Next.js-15.2.8-black)
![React](https://img.shields.io/badge/React-19-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06b6d4)

The personal engineering portfolio of **Tanmoy Ganguly**, focused on data engineering, reliable data systems, software projects, academic research and technical writing.

**Production:** https://www.xanmoy.dev  
**Repository:** https://github.com/xanmoy/xanmoy-dev

This repository contains the portfolio application, not the underlying employer systems or the independent engineering projects showcased on the website.

## Contents

- [Purpose and scope](#purpose-and-scope)
- [Architecture](#architecture)
- [Technology decisions](#technology-decisions)
- [Repository structure](#repository-structure)
- [Routes and content](#routes-and-content)
- [Design system and interaction](#design-system-and-interaction)
- [JARVIS contact service](#jarvis-contact-service)
- [Security and privacy](#security-and-privacy)
- [API reference](#api-reference)
- [Search and social metadata](#search-and-social-metadata)
- [Local development](#local-development)
- [Environment variables](#environment-variables)
- [Deployment and operations](#deployment-and-operations)
- [Dependency inventory](#dependency-inventory)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Known limitations and technical debt](#known-limitations-and-technical-debt)
- [Roadmap](#roadmap)
- [Ownership and licensing](#ownership-and-licensing)

## Purpose and scope

The site acts as a professional identity, a structured catalogue of engineering work, a research archive and a contact channel. Its design prioritizes readable content, shareable URLs, discoverability, a distinctive visual identity and limited operational overhead.

Implemented in the repository:

- Public homepage, profile, project catalogue, individual case studies, research publications and writing.
- Responsive navigation, reusable visual components and light, dark and system appearance modes.
- XanShell, a browser-based command interface for exploring portfolio information.
- JARVIS, a conversational contact form with server-side validation, bot verification, distributed rate limiting and email delivery.
- Canonical URLs, route metadata, structured data, sitemap, robots directives and generated social preview artwork.

The website currently uses source-controlled content rather than a general-purpose database or CMS. Supabase, a private admin dashboard, persistent inbox and first-party analytics are proposed future work, not implemented functionality. Production environment values have been configured by the owner; runtime delivery and protection behavior still require end-to-end verification.

## Architecture

```mermaid
flowchart TD
    U[Visitor browser] --> V[Vercel deployment]
    V --> N[Next.js App Router]
    N --> P[Public pages and shared layout]
    P --> D[Typed content and static assets]
    P --> C[Client interactions]
    C --> S[XanShell]
    C --> J[JARVIS contact form]
    J --> T[Cloudflare Turnstile widget]
    J --> A[Node.js contact API]
    A --> TV[Turnstile Siteverify]
    A --> R[Upstash Redis REST API]
    A --> DNS[DNS MX resolver]
    A --> E[Resend email API]
    E --> I[Owner mailbox]
    N --> O[Edge social-card endpoint]
    N --> M[Metadata routes]
```

### Architectural boundaries

| Layer | Responsibility |
| --- | --- |
| Presentation | React components, Tailwind utilities, custom CSS, accessible controls and SVG illustrations. |
| Routing | Next.js App Router, nested layouts, dynamic slug routes and metadata endpoints. |
| Content | Typed TypeScript modules and page-level data in Git; no CMS or relational database required for public pages. |
| Interaction | Client-side state for appearance, terminal commands and contact steps; server rendering remains available for content pages. |
| Application service | Server-only contact endpoint validates requests and coordinates external services. |
| Security | Cloudflare Turnstile, HMAC-derived Redis rate-limit identifiers, atomic quota enforcement and input checks. |
| Delivery | Resend submits contact messages to the owner's configured mailbox. |
| Hosting | Vercel builds and serves the Next.js application and hosts its server functions. |

Server and client code are separated using App Router conventions. Interactive components declare `"use client"`; the public page and layout components can run on the server. The contact API explicitly uses the Node.js runtime for DNS and cryptography. The social card uses the Edge runtime. A browser session does not receive server API credentials.

The Redis service stores rate-limit counters, not portfolio content or an inbox. There is no AI inference service, actual shell execution, ETL engine, employer database connection or persistent visitor account system in this application.

## Technology decisions

| Technology | Role and rationale |
| --- | --- |
| Next.js 15.2.8 | Unified routing, server rendering, React integration, metadata and HTTP handlers; avoids maintaining a separate backend service for a small site. |
| React 19 / React DOM | Component composition and declarative state for interactive sections. |
| TypeScript 5 | Typed content models, component contracts and editor feedback; runtime input validation remains necessary for HTTP requests. |
| Tailwind CSS 3.4 | Utility styling for responsive layouts, spacing and consistent component design. |
| Custom CSS | Portfolio-specific layout, colors, animations and visual identity beyond generic component defaults. |
| PostCSS | Processes Tailwind styles during builds. |
| shadcn/ui-style components | Source-owned UI wrappers that can be customized without a separately deployed design system. |
| Radix UI | Headless interaction primitives for reusable controls and accessibility semantics. |
| Lucide React | Consistent scalable SVG icons without requiring raster icon assets. |
| next-themes | Persists appearance preferences and supports the operating-system color scheme. |
| Framer Motion | Declared animation toolkit for component-level motion; the current pipeline illustration primarily uses CSS animation. |
| Native SVG | Resolution-independent diagrams, pipeline artwork and favicon; can be styled with CSS. |
| Inter / next/font | Root typography with Next.js font loading. Additional Google Fonts CSS imports and local font assets are retained in the repository. |
| Vercel | Managed Next.js deployment, server/edge execution, environment configuration and deployment previews. |
| Cloudflare Turnstile | Human/bot challenge with server-side token verification, avoiding a custom CAPTCHA service. |
| Upstash Redis | Shared expiring counters across serverless invocations; avoids unreliable in-memory quotas. |
| Redis Lua | Checks and increments all applicable quotas in one atomic operation, avoiding race conditions between requests. |
| Resend | Transactional email API; avoids operating an SMTP server. |
| Node.js DNS and crypto | MX checks and keyed hashing using built-in runtime functionality. |
| Git and GitHub | Versioned content, configuration, code review and deployment integration. |
| Cloudinary | Externally hosted profile photograph; avoids embedding the full-resolution photograph in application source. |
| jsDelivr / Simple Icons / Devicon | External technology icons for the skills marquee; some icons are also served locally. |

Python, ClickHouse, Airbyte, Spark, Kafka, Fabric, FastAPI, Streamlit, LangChain and FAISS appear in showcased skills or projects. They are not runtime dependencies of this website.

## Repository structure

```text
research-xanmoy/
├── app/
│   ├── page.tsx                       # Homepage
│   ├── layout.tsx                     # Root layout, theme, global metadata
│   ├── globals.css                    # Active global design system
│   ├── icon.svg                       # Favicon
│   ├── not-found.tsx                  # Custom 404
│   ├── about/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   ├── databridge/page.tsx
│   │   └── medinova-ai/page.tsx
│   ├── research/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── contact/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── terminal/page.tsx
│   ├── api/
│   │   ├── send-email/route.ts
│   │   └── social-card/route.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── header.tsx / footer.tsx
│   ├── theme-provider.tsx
│   ├── data-pipeline-art.tsx
│   ├── experience-list.tsx
│   ├── tech-marquee.tsx
│   ├── projects.tsx
│   ├── contact-verification.tsx
│   ├── terminal.tsx / floating-shell.tsx
│   ├── ui/                            # Reusable UI primitives
│   └── ...                            # Additional and historical components
├── lib/
│   ├── data/
│   │   ├── blog-data.ts
│   │   ├── research-data.ts
│   │   └── medinova-data.ts
│   ├── seo.ts
│   └── utils.ts
├── hooks/                             # Toast and mobile hooks
├── public/                            # Images, diagrams, icons and font assets
├── styles/                            # Additional stylesheet
├── types/                             # Type declarations
├── docs/contact-security.md
├── components.json                    # shadcn configuration
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── yarn.lock
└── README.md
```

This tree emphasizes active entry points and important supporting modules. The repository also retains earlier components, such as `hero.tsx`, `exprience.tsx`, `chatbot.tsx`, `xanBot.tsx` and `xsh.tsx`; presence in the repository does not imply current mounting on a public route.

## Routes and content

| Route | Purpose / data source |
| --- | --- |
| `/` | Selected projects, introduction, corporate and volunteer experience, skills marquee, writing and contact links. |
| `/about` | Professional profile, education, credentials and technical skills. |
| `/projects` | Project catalogue, including independent, professional and earlier projects. |
| `/projects/databridge` | Independent data integration project, architecture, quality gates and development roadmap. |
| `/projects/medinova-ai` | Applied AI case study backed by `lib/data/medinova-data.ts`. |
| `/research` | Research catalogue from `lib/data/research-data.ts`. |
| `/research/[slug]` | Individual research detail; unknown slugs return 404. |
| `/research/nearkart` | NearKart research publication and scholarly metadata. |
| `/research/medinova-ai` | Permanent redirect to the current project URL. |
| `/blog` | Writing catalogue from `lib/data/blog-data.ts`. |
| `/blog/[slug]` | Typed article rendering, related articles, 404 for unknown slugs, redirect for external articles. |
| `/contact` | JARVIS contact flow and direct contact alternatives. |
| `/terminal` | XanShell and keyboard shortcut help. |
| `/api/send-email` | POST-only contact submission. |
| `/api/social-card` | GET-generated 1200 × 630 social image. |
| `/robots.txt` | Crawler directives. |
| `/sitemap.xml` | Canonical public URLs generated from route and content data. |
| `/icon.svg` | Site icon. |

### Showcased projects

- **DataBridge:** independent, configuration-driven integration tooling in development. Its documentation lives at [databridge-labs/docs](https://github.com/databridge-labs/docs). The portfolio does not claim its planned connectors or architecture are already complete.
- **Enterprise Data Extraction Portal:** professional work described at a high level; proprietary source, operational credentials and company data are excluded.
- **MediNova AI:** independent document-grounded QA prototype using Python, LangChain, Llama 2, FAISS and Chainlit. See [source repository](https://github.com/xanmoy/medinova). It is not a clinically validated service and is not run by this portfolio.
- **NearKart:** academic research presented in the research section. [Publication](https://ijsrst.com/IJSRST25121440) · [DOI](https://doi.org/10.32628/IJSRST25121440).

### Updating content

Edit the corresponding page or typed data module, keep slugs stable, and update metadata when adding new pages. Blog content supports paragraph, heading, subheading, image, code, quote and list blocks, together with tags, related posts, cover artwork and optional external URLs. Research and MediNova content have dedicated data models. Experience is consolidated in `components/experience-list.tsx`; project listing content is in `components/projects.tsx` and selected homepage items in `app/page.tsx`. Keep cross-page summaries and XanShell output consistent when changing professional information.

## Design system and interaction

The current visual identity uses a deep forest-green dark palette with mint accents and a warm, light alternative. `app/globals.css` contains the portfolio-specific `pf-*` styles; Tailwind maps shared CSS variables to semantic utility classes.

- Floating navigation uses Next.js links, route-aware active state and `aria-current`.
- Root layout mounts the global navigation, footer, theme provider and floating terminal shortcut.
- The footer presents three appearance choices with accessible buttons and an animated visual indicator; it is not a draggable slider.
- Theme state is persisted by next-themes; dark is the default, and system mode follows the OS. The footer checks mounting before reflecting theme state to reduce hydration mismatch.
- The hero pipeline illustration uses SVG paths and CSS motion to show databases, APIs and files flowing through transformation and validation to warehouse and analytics outputs. It is illustrative, not live telemetry.
- Project cards use compact, CSS-driven visual metaphors; the project detail pages include dedicated SVG illustrations.
- Responsive styles, reduced-motion handling, semantic landmarks and accessible labels are part of the design approach. Full accessibility compliance has not been independently audited.
- `lib/utils.ts` exposes `cn()`, combining clsx and tailwind-merge to compose conditional utility classes and resolve conflicting Tailwind classes.

### XanShell

XanShell (`components/terminal.tsx`) is a local React command interpreter, not a Linux shell, remote terminal or arbitrary code execution environment. It uses a finite command switch, browser state and Next.js navigation. Commands expose portfolio information and a virtual directory structure.

| Commands | Purpose |
| --- | --- |
| `help`, `about`, `experience`, `skills` | Discover commands and profile information. |
| `projects`, `research`, `blog`, `contact` | Explore content categories. |
| `goto PAGE`, `cd DIR`, `ls`, `pwd` | Navigate public routes or virtual directories. |
| `date`, `whoami`, `uname`, `xanfetch` | Browser/local simulated shell information. |
| `clear` | Clear visible command output. |

Keyboard support includes Enter to execute a command, arrow-key history and Tab completion. Command history is session component state, not server logs or a filesystem. The floating shortcut is hidden on the terminal route itself.

## JARVIS contact service

JARVIS is a **deterministic conversational form**, not an LLM-powered chatbot. It collects a name, an email address and a message in sequence, requires a Turnstile token and calls the same-origin contact API. The component tracks sending state, prevents concurrent submissions within that component, handles errors and resets the challenge after failed attempts. The direct contact links provide an alternative when the form is unavailable.

```mermaid
sequenceDiagram
    participant B as Browser / JARVIS
    participant T as Turnstile
    participant A as Next.js contact API
    participant R as Upstash Redis
    participant D as DNS
    participant E as Resend
    B->>T: Obtain challenge token
    T-->>B: Token
    B->>A: POST JSON contact submission
    A->>A: Validate origin, config, size and fields
    A->>T: Siteverify token
    T-->>A: Verification result, hostname and action
    A->>R: Atomic quota check and increment
    R-->>A: Allow or deny
    A->>D: Resolve email-domain MX
    D-->>A: DNS result
    A->>E: Submit plain-text message
    E-->>A: Provider result
    A-->>B: JSON success or safe error
```

Diagram shows the successful path; any failed validation short-circuits the remaining steps.

### Why these services are separate

Turnstile verifies the challenge, Redis enforces shared quotas, DNS checks domain mail configuration, and Resend handles delivery. None alone establishes identity or eliminates spam. Keeping the services separate provides defense in depth and avoids sending verification emails to arbitrary visitor-supplied addresses.

## Security and privacy

The following controls are implemented in [app/api/send-email/route.ts](app/api/send-email/route.ts) and [components/contact-verification.tsx](components/contact-verification.tsx).

| Control | Implementation / rationale |
| --- | --- |
| Origin allowlist | Accepts the two HTTPS production origins only; reduces browser cross-origin abuse. Origin alone is not authentication. |
| Fail-closed configuration | Missing server-side settings result in service unavailable rather than bypassing controls. |
| Content type and size | Requires JSON; checks declared length and actual streamed body against 24,000 bytes. |
| Input validation | Required strings; nonempty name/message/token; bounds of 120 name, 254 email, 5,000 message and 2,048 token characters. |
| Honeypot | Hidden website field must be an empty string. |
| Email validation | Normalizes the address and checks syntax; rejects selected placeholder/disposable domains and invalid suffixes. |
| Turnstile | Explicit widget render, expiration/error handling, server verification of success, approved hostname and contact action. |
| Rate limiting | Upstash REST API executes atomic Redis Lua across three expiring quota keys. |
| HMAC-SHA256 | Keyed hashing of normalized email and platform-forwarded IP before forming Redis keys; pseudonymization, not anonymity. |
| MX lookup | Verifies a non-null MX record exists; rejects domains without usable explicit MX records. |
| Fixed delivery routing | Server controls sender, recipient and subject; visitor address is only Reply-To and labeled unverified in the message. |
| Plain-text messages | User content is sent as text rather than an HTML email template. |
| Failure handling | Safe error responses and no-store caching; no success response on provider rejection. |
| Timeouts | Five-second Redis REST and six-second Siteverify fetch timeout. |

### Rate-limit behavior

| Scope | Maximum accepted quota reservations | Expiry |
| --- | --- | --- |
| IP-derived identifier | 15 | 3,600 seconds |
| Email-derived identifier | 10 | 3,600 seconds |
| Global | 60 | 86,400 seconds |

These are fixed-duration windows starting at the first counted request for each key, **not sliding windows**. The Lua script first checks all counters, then increments each and sets expiration on first use. A rejected quota check does not partially increment counters. Quotas are reserved after successful challenge verification but before MX checks and email delivery; unsuccessful DNS/delivery attempts may therefore consume quota. Missing Vercel forwarded IP information shares an unknown-IP bucket.

Redis is used for atomic, distributed state rather than process-local memory because multiple serverless invocations may handle concurrent requests. Do not use a read-only token for this service. Avoid eviction of active rate-limit keys.

### Privacy boundaries

The form collects only the submitted name, email and message for contact purposes. The application does not currently persist those messages in a first-party database. Resend and the recipient's email provider may retain message data under their own policies. Turnstile processes verification requests and Upstash retains expiring counters. IP and email rate-limit keys are pseudonymized using a server secret; the global counter contains no visitor identifier.

A valid MX record and human challenge do not prove ownership of an email address. The blocklist is limited and the MX-only policy may reject legitimate fallback-mail domains. Do not interpret these checks as identity verification, a comprehensive anti-abuse guarantee or a privacy compliance certification.

Further setup notes: [Contact security documentation](docs/contact-security.md).

## API reference

### POST /api/send-email

Expected JSON fields:

```json
{
  "name": "Example Visitor",
  "email": "visitor@example.org",
  "message": "Example contact message",
  "token": "<fresh Turnstile token>",
  "website": ""
}
```

This is a schema illustration only: example.org is intentionally blocked by the implementation and the placeholder token is not valid. A real submission requires a fresh verified token and an approved origin. Do not use the endpoint as a generic mail relay.

Success:

```json
{"success": true}
```

Errors use the shape `{"success":false,"error":"Human-readable explanation"}`.

| HTTP status | Meaning |
| --- | --- |
| 200 | Resend accepted the submission; not proof of inbox receipt. |
| 400 | Invalid input, blocked domain or certain MX failures. |
| 403 | Disallowed origin or challenge verification failed. |
| 413 | Request exceeds body size limit. |
| 415 | Unsupported content type. |
| 429 | One or more rate limits exceeded. |
| 502 | Email provider returned an error. |
| 503 | Missing configuration or dependent service unavailable. |

The endpoint exports a POST handler only and runs in Node.js. Response bodies are marked no-store.

### GET /api/social-card

Implemented with `ImageResponse` from `next/og` and the Edge runtime. It produces a 1200 × 630 image containing the site's identity, data engineering message and visual branding. The URL is versioned in metadata with `?v=2` to help refresh social caches after artwork changes. Current artwork is site-wide rather than individualized for each page.

## Search and social metadata

`lib/seo.ts` centralizes site URL, person identity, default description, page metadata and safe JSON-LD serialization.

- Canonical origin: `https://www.xanmoy.dev`.
- Page-specific titles, descriptions and canonical links using the Next.js Metadata API.
- Open Graph and Twitter large-image previews using the generated social card.
- Root Person and WebSite JSON-LD entities; ScholarlyArticle for NearKart and BlogPosting for rendered local articles.
- JSON-LD serializer escapes less-than characters before embedding in HTML.
- `app/sitemap.ts` generates deduplicated URLs from public routes, research slugs and local blog posts; external blog articles are excluded.
- `app/robots.ts` allows public crawling and disallows the contact API path. Robots directives are advisory, not a security barrier.
- Unknown content slugs return not-found responses and non-indexing metadata.
- Old MediNova research route permanently redirects to its project URL.
- The app icon is SVG and explicitly declared in root metadata.

Search indexing and social crawler cache refresh depend on external services; metadata implementation does not guarantee rankings or immediate preview updates.

## Local development

### Prerequisites

- Git.
- A supported Node.js runtime compatible with the pinned Next.js version; Node.js 22 is a practical development baseline, not a repository-enforced engine constraint.
- npm, using the committed npm lockfile for reproducible installation.
- Network access for dependency and external asset loading.

```bash
git clone https://github.com/xanmoy/xanmoy-dev.git
cd research-xanmoy
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run build           # Production compilation
npm run start           # Serve the compiled build
npx tsc --noEmit        # Explicit TypeScript check
npm run lint            # Existing manifest lint command
```

The repository currently retains npm, pnpm and Yarn lockfiles. Prefer a single package manager per workflow; this guide chooses npm. Do not regenerate unrelated lockfiles casually. If npm ci reports lockfile drift, investigate before intentionally updating dependencies. Lint tooling and scripts should be reviewed rather than assuming the lint command passes.

### Local contact testing

The production origin and Turnstile hostname allowlists do not include localhost or arbitrary preview domains. Public pages can be developed without contact credentials, but the contact endpoint will not operate normally on localhost. For integration testing, use an explicitly approved isolated test environment with separate challenge keys, recipient and Redis state; do not weaken production checks or point disposable test traffic at the production mailbox.

## Environment variables

Create a private `.env.local` for appropriate development/test configuration, or set variables through the Vercel project settings. The repository ignores `.env*` files.

```dotenv
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
CONTACT_RATE_SECRET=
RESEND_API_KEY=
```

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public / Config | Client widget site key, included at build time. |
| `TURNSTILE_SECRET_KEY` | Server secret | Authorizes server token verification. |
| `UPSTASH_REDIS_REST_URL` | Server configuration | HTTPS REST database endpoint, not TCP endpoint. |
| `UPSTASH_REDIS_REST_TOKEN` | Server secret | Read/write authorization for counters and Lua. |
| `CONTACT_RATE_SECRET` | Server secret | Random key used for HMAC-derived quota identifiers. |
| `RESEND_API_KEY` | Server secret | Authorizes transactional mail submissions. |

Generate the rate-limit secret locally:

```bash
openssl rand -hex 32
```

Never commit, screenshot publicly, log or place server credentials in NEXT_PUBLIC variables. The Turnstile public site key is intentionally public. Restrict the Resend key to sending and the appropriate sender domain where supported. Rotate any exposed credentials and redeploy; rotating the rate secret changes derived quota identifiers and can reset effective rate limits.

## Deployment and operations

### Vercel

1. Import the GitHub repository into Vercel with the Next.js framework preset.
2. Use the repository root and a consistent dependency installation workflow.
3. Attach the canonical www domain and configure the apex domain/redirect as appropriate.
4. Add the six environment variables in the correct production project.
5. Configure the preferred function region near the Redis database.
6. Deploy or redeploy the main branch and verify the custom domain points to the ready deployment.
7. Perform the production smoke checks below.

The owner selected Mumbai for Upstash and configured the Vercel function region to match (bom1). Dashboard settings are external to this repository and should be verified after deployment. Static assets and edge handlers have different delivery behavior from regional Node.js functions.

### External services

| Service | Setup |
| --- | --- |
| [Cloudflare Turnstile](https://dash.cloudflare.com/) | Managed widget for www.xanmoy.dev and xanmoy.dev; server expects action contact. |
| [Upstash](https://console.upstash.com/) | Redis database in Mumbai, REST access, TLS, persistence, no additional read region and eviction disabled as selected by owner. |
| [Resend](https://resend.com/) | Sending key, authorized sender and recipient; current implementation uses a Resend onboarding sender. |
| [Vercel](https://vercel.com/dashboard) | Production environment variables, custom domain, deployments and runtime logs. |

The current sender uses onboarding@resend.dev. Its account-specific sending restrictions must be checked in Resend. A verified custom sending domain is a potential production improvement.

### Monitoring and incident response

Use Vercel build/function logs for deployment or runtime failures, Turnstile dashboard for challenge activity, Upstash metrics for quota activity and Resend delivery logs for email status. Avoid logging raw contact data, tokens or credentials. If credentials leak, revoke them at the provider, replace production environment variables, redeploy and check that obsolete deployments cannot still use the compromised credential.

Changes to the public site key require a new build. Environment updates do not automatically update an already-built deployment. A Git revert or known-good deployment can restore application code, but verify current credentials and service compatibility independently.

## Dependency inventory

Versions below are the declarations in package.json, not necessarily exact resolved lockfile versions. The purpose column describes each package's role or intended use; some are retained by the reusable UI library or earlier implementations rather than used on active routes.

### Framework and shared utilities

| Package | Declared version | Purpose |
| --- | --- | --- |
| next | 15.2.8 | App framework, routing, metadata, rendering and API handlers. |
| react / react-dom | ^19 | Components and DOM rendering. |
| typescript | ^5 | Static type analysis (development). |
| @types/node | ^22 | Node runtime type declarations (development). |
| @types/react / @types/react-dom | ^19 | React type declarations (development). |
| ts-node | ^10.9.2 | TypeScript execution tooling; no dedicated script currently declared. |
| tailwindcss | ^3.4.17 | Utility CSS compiler (development). |
| postcss | ^8 | CSS build pipeline (development). |
| autoprefixer | ^10.4.20 | Vendor-prefix utility, declared but not explicitly enabled in current PostCSS config. |
| tailwindcss-animate | ^1.0.7 | Tailwind animation utilities, enabled in Tailwind config. |
| class-variance-authority | ^0.7.1 | Reusable component variant class definitions. |
| clsx | ^2.1.1 | Conditional CSS class composition. |
| tailwind-merge | ^2.5.5 | Conflict-aware Tailwind class merging. |
| next-themes | ^0.4.4 | Theme preference and system appearance. |
| next-sitemap | ^4.2.3 | Retained sitemap package; active sitemap is native App Router metadata, not this package. |
| resend | ^4.2.0 | Transactional mail SDK. |

### UI primitives (Radix)

Radix packages are used by the source-owned UI component library under components/ui. The package prefix in the following table is `@radix-ui/react-`.

| Suffix | Declared version | Purpose |
| --- | --- | --- |
| accordion | ^1.2.2 | Expandable sections. |
| alert-dialog | ^1.1.4 | Confirmation and alert dialogs. |
| aspect-ratio | ^1.1.1 | Aspect-constrained containers. |
| avatar | ^1.1.2 | Profile image and fallback. |
| checkbox | ^1.1.3 | Checkbox controls. |
| collapsible | ^1.1.2 | Expand/collapse containers. |
| context-menu | ^2.2.4 | Contextual action menus. |
| dialog | ^1.1.4 | Modal and overlay foundations. |
| dropdown-menu | ^2.1.4 | Dropdown action menus. |
| hover-card | ^1.1.4 | Hover-triggered supplemental content. |
| label | ^2.1.1 | Form labels. |
| menubar | ^1.1.4 | Application-style menus. |
| navigation-menu | ^1.2.3 | Navigation primitives. |
| popover | ^1.1.4 | Anchored overlay content. |
| progress | ^1.1.1 | Progress indicator. |
| radio-group | ^1.2.2 | Exclusive option controls. |
| scroll-area | ^1.2.2 | Scrollable UI containers. |
| select | ^2.1.4 | Selection menus. |
| separator | ^1.1.1 | Semantic dividers. |
| slider | ^1.2.2 | Numeric range controls. |
| slot | ^1.1.1 | Component composition via child elements. |
| switch | ^1.1.2 | Boolean toggles. |
| tabs | ^1.1.2 | Tabbed panels. |
| toast | ^1.2.4 | Toast notification primitives. |
| toggle | ^1.1.1 | Pressed/unpressed buttons. |
| toggle-group | ^1.1.1 | Grouped toggle controls. |
| tooltip | ^1.1.6 | Supplemental tooltip text. |

### Interaction, forms, visualization and additional components

| Package | Declared version | Purpose |
| --- | --- | --- |
| @hookform/resolvers | ^3.9.1 | Schema validation adapters for React Hook Form. |
| react-hook-form | ^7.54.1 | Reusable form state; active JARVIS flow uses React state. |
| zod | ^3.24.1 | Runtime schema validation toolkit; contact handler currently validates manually. |
| cmdk | 1.0.4 | Command menu UI; XanShell uses its own interpreter. |
| date-fns | 4.1.0 | Date utilities. |
| react-day-picker | 9.6.5 | Calendar UI. |
| embla-carousel-react | 8.5.1 | Carousel component. |
| framer-motion | ^12.6.3 | Motion and transition toolkit. |
| input-otp | 1.4.1 | OTP input primitive; no contact OTP verification is implemented. |
| lucide-react | ^0.454.0 | SVG interface icons. |
| react-icons | ^5.5.0 | Additional icon collections. |
| react-intersection-observer | ^9.16.0 | Visibility-triggered component behavior. |
| react-resizable-panels | ^2.1.7 | Resizable layout panels. |
| react-vertical-timeline-component | ^3.6.0 | Timeline visualization for historical components. |
| recharts | 2.15.0 | Reusable chart primitives; no live analytics dashboard currently exists. |
| sonner | ^1.7.1 | Toast notification component. |
| vaul | ^1.1.2 | Drawer UI primitive. |

Cloudflare and Upstash are called via native fetch, so no dedicated client SDK is required. The contact endpoint uses Node built-ins for DNS and HMAC. Supabase packages are not present in the current manifest.

### Configuration reference

| File | Role |
| --- | --- |
| package.json | Runtime and development dependencies, dev/build/start/lint scripts. |
| package-lock.json / pnpm-lock.yaml / yarn.lock | Package manager resolution records; consolidate deliberately in future. |
| next.config.mjs | Next.js configuration and optional local override import; currently disables build-time lint/type failures, uses unoptimized images and enables experimental parallel build options. |
| tsconfig.json | Strict TypeScript, noEmit, bundler module resolution, JSX preservation, Next plugin and @/* root alias. |
| tailwind.config.ts | Class-based dark mode, content scanning, theme variables and animation plugin. |
| postcss.config.mjs | Tailwind PostCSS plugin. |
| components.json | shadcn style, TypeScript/RSC configuration, CSS variables, aliases and Lucide icons. |
| .gitignore | Excludes dependencies, build output, environment files, Vercel local state and generated TypeScript files. |

## Verification and troubleshooting

### Release checklist

- [ ] Install with the selected lockfile and produce a successful production build.
- [ ] Run explicit type checking and working lint checks.
- [ ] Verify navigation, mobile layout, keyboard interaction and all appearance modes.
- [ ] Open project, research and blog detail routes; verify unknown slugs return 404.
- [ ] Check the legacy MediNova redirect and external article redirect.
- [ ] Verify robots.txt, sitemap.xml, icon.svg, canonical links and social-card output.
- [ ] Verify XanShell supported commands, autocomplete, history and route navigation.
- [ ] Verify contact flow in an approved environment: missing/expired/replayed token, invalid origin, invalid fields, oversized body, blocked domain, rate-limit enforcement and a genuine submission.
- [ ] Confirm Resend acceptance and actual inbox delivery; inspect Upstash metrics.
- [ ] Test missing configuration and provider failure behavior in an isolated environment.
- [ ] Review dependencies for security advisories and ensure no secrets are committed.

These are recommended checks, not a claim that they have already passed. No automated test suite or dedicated GitHub Actions workflow was found in the inspected repository tree.

| Symptom | Diagnostic |
| --- | --- |
| Contact verification does not appear | Verify public site key, redeployment, widget hostname and third-party script access. |
| 403 from contact API | Check approved HTTPS origin, fresh token, hostname and action. |
| 400 from contact API | Check payload, honeypot, address syntax, blocklist and explicit MX record. |
| 429 from contact API | Quota exhausted; wait for expiry or use direct contact. Do not remove production protection for testing. |
| 502 from contact API | Inspect Resend sending authorization, sender/recipient restrictions and delivery logs. |
| 503 from contact API | Check server variables, Redis connectivity, Turnstile verification and DNS availability. |
| Social preview is stale | Verify generated image and metadata; social platforms may cache previews. |
| Deployment succeeds but code has type issues | Run TypeScript separately; current build configuration suppresses type errors. |
| Local contact form does not send | Expected with production-only origin restrictions; use a separately approved test environment. |

## Known limitations and technical debt

- Current Next.js configuration ignores lint and TypeScript errors during builds. Restore strict build gates after resolving existing issues.
- Multiple lockfiles and retained dependencies/components can increase maintenance complexity. Audit actual imports, remove unused code carefully and standardize dependency management.
- Next.js image optimization is disabled in configuration. External images, icon CDNs and font imports add external availability/performance dependencies; evaluate optimized/local alternatives.
- Check font asset usage and licensing before redistribution. Trial font files are present; their presence is not proof of permission to redistribute them.
- The pinned framework and dependency versions need routine security advisory checks and deliberate upgrades.
- The contact service uses a limited domain blocklist, explicit MX checks and a global quota; it can reject legitimate traffic, cannot prove mailbox ownership and remains susceptible to distributed abuse or quota exhaustion.
- No persistent inbox, administrative authentication, visitor analytics database, automated integration tests or formal accessibility/security audit is currently implemented or evidenced.
- Provider configuration and production behavior have not been independently verified by this README update.

## Roadmap

### Planned: Supabase-backed administration

The next proposed milestone is a private administration console while retaining the existing public presentation, bot protection, Redis quotas and email integration.

```mermaid
flowchart LR
    P[Public portfolio] --> A[Next.js application]
    O[Authorized owner] --> AD[Private admin console]
    AD --> AU[Supabase Auth]
    AD --> A
    A --> DB[(Supabase PostgreSQL)]
    A --> ST[Supabase Storage]
    A --> R[Existing Redis quotas]
    A --> E[Existing Resend delivery]
```

This is a **future architecture**, not deployed infrastructure.

| Phase | Proposed scope |
| --- | --- |
| 1 | Supabase project, versioned migrations, private administrator authentication and least-privilege RLS policies. |
| 2 | Contact inbox, validated-message persistence, delivery status and retention/deletion controls. |
| 3 | Privacy-conscious event collection and SQL-based aggregate analytics with documented metric definitions. |
| 4 | Draft/publish workflows for projects, writing and research, with server-rendered public content and cache invalidation. |
| 5 | Optional controlled storage for media and documents, audit logs, monitoring and backup/recovery procedures. |

Potential tables: projects, articles, publications, contact_messages, page_views, site_settings and audit_logs. Final schema, data retention, authentication provider, migration strategy and storage policies have not yet been selected. Admin authorization must be enforced on the server and in database policies; hiding an admin URL is not security. Service-role credentials must remain server-side.

The objective is to add a durable content and operational data layer, not replace Redis as the rate limiter or Turnstile as the challenge provider.

## Ownership and licensing

Maintained by **Tanmoy Ganguly**.

- Website: https://www.xanmoy.dev
- GitHub: https://github.com/xanmoy
- LinkedIn: https://www.linkedin.com/in/xanmoy

The package manifest marks this application private. No repository-level software license was found in the inspected tree; public visibility alone does not grant permission to reuse or redistribute code, photographs, fonts, publications or other assets. Third-party libraries, artwork and independently linked projects retain their respective licenses. Employer project descriptions do not authorize access to proprietary code, datasets or infrastructure.

---

Built with curiosity, with an emphasis on reliable systems, clear engineering decisions and continuous improvement.

## Supabase private contact inbox

Optional server-side PostgreSQL persistence for successful JARVIS contact emails. Existing Turnstile, Redis, MX validation and Resend delivery remain unchanged. If Supabase is absent or unavailable, email delivery still works; archive failures are logged without contact details. This is best-effort archival, not a guaranteed delivery queue.

1. Create a project at https://supabase.com/dashboard.
2. Run [the contact migration](supabase/migrations/202612070001_contact_messages.sql) in the SQL Editor.
3. Set `SUPABASE_URL` to the project HTTPS URL and `SUPABASE_SECRET_KEY` to its new `sb_secret_...` key in Vercel's server-only environment variables. Never use a public prefix or commit the key.
4. Redeploy and submit a legitimate test message on the production contact page. Verify the Resend email and the row in Table Editor → contact_messages.

The table has RLS enabled and no public access grants; only the trusted server role can access it. The Resend ID is unique. Contact content is personal data: restrict dashboard access, define a retention period, and delete records no longer needed. No raw IP addresses or verification tokens are stored. A custom admin UI is not yet implemented.

## Cloudinary media delivery

Public portfolio media is configured in [lib/media.ts](lib/media.ts). The existing portrait is delivered by Cloudinary with automatic format/quality and a bounded width. Blog and project graphics retain bundled fallbacks until their Cloudinary URLs are configured. The About page includes a View CV (PDF) link using the known public asset URL when lookup fails.

Upload your approved public CV and media using the Cloudinary Media Library console; copy the HTTPS delivery URL (not an account-console URL). Configure the following optional Vercel environment variables as public configuration (not secrets), then redeploy:

```env
NEXT_PUBLIC_CLOUDINARY_RESUME_URL=
NEXT_PUBLIC_CLOUDINARY_PORTRAIT_URL=
NEXT_PUBLIC_CLOUDINARY_BLOG_ETL_URL=
NEXT_PUBLIC_CLOUDINARY_BLOG_COVER_URL=
NEXT_PUBLIC_CLOUDINARY_DATABRIDGE_URL=
NEXT_PUBLIC_CLOUDINARY_MEDINOVA_URL=
NEXT_PUBLIC_CLOUDINARY_PORTAL_URL=
NEXT_PUBLIC_CLOUDINARY_NEARKART_URL=
````

URLs must use HTTPS on res.cloudinary.com and the public upload delivery path. For PDFs on a free account, enable PDF/ZIP delivery in the Cloudinary product environment Security settings; verify the URL in a signed-out browser. Use versioned delivery URLs when replacing assets to avoid stale caches. No upload endpoint, API secret, or SDK is needed for read-only delivery. Never place API secrets in NEXT_PUBLIC variables. Only upload media and a CV suitable for public access; keep private records in private storage. Local bundled assets and external organization logos are retained for now.

### Server-side Cloudinary credentials

Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in Vercel. Keep the key and secret private, without `NEXT_PUBLIC_`. The About page resolves the designated public PDF using Cloudinary's authenticated Admin REST API (no additional SDK dependency). Upload the approved CV as resource type image, delivery type upload, format PDF, public ID exactly `TanmoyGangulyResume` (without the .pdf extension). A Media Library folder alone does not necessarily set the public ID. Overwrite the same public ID for future revisions; use versioned URLs returned by the API. The lookup is cached/revalidated hourly; an explicit `NEXT_PUBLIC_CLOUDINARY_RESUME_URL` is a fallback when automatic lookup fails. If the asset is missing or the API is unavailable the About page still renders. No public upload or account-listing route exists. Verify PDF delivery in a signed-out browser before publishing.

### Next Cloudinary rendering

The profile portrait uses the Next Cloudinary v6 client component with responsive sizes and automatic format/quality; the Next.js image optimizer is no longer globally disabled. Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=ccxvo8lk` as public configuration. Private credentials remain exclusively in the server API module. The CV is an original PDF, not an image transformation. Its confirmed public ID is `TanmoyGangulyResume` in the Media Library documents folder. If lookup fails, its known delivery URL is used. Cloudinary must permit PDF delivery; an HTTP 401 from its CDN cannot be fixed by the client SDK.

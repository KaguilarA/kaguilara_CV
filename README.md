# Kevin Aguilar — Senior Full Stack Developer & Software Architect CV Web App

High-performance, futuristic portfolio & interactive CV application built with React 19, TypeScript, Tailwind CSS, HTML5 Canvas 2D engine, and native Web Audio API.

---

## CV content

All content previously defined in `src/data/resumeData.ts` lives in
`src/data/resumeData.json`: personal information, experience, architecture,
skills, certifications, games, and open-source libraries. Edit this JSON to
update those sections or copy it into a database or another service.

`src/types/resume.ts` defines the `ResumeData` contract, and
`src/data/resumeData.ts` keeps the existing typed exports for the components.
The JSON is currently bundled with the application, so publishing changes still
requires a build. Backend loading, authentication, and editing are future work.
Spanish translations remain in `src/i18n.tsx`; update them when changing
translated content.

### Concise PDF for applications

The download buttons serve the reviewed two-page PDFs in `public/cv` directly,
using the selected language and an explicit download filename. Native browser
printing still renders `ResumePrint` with curated bilingual content from
`src/data/printResume.json`. This is a concise Senior Full Stack (Angular/Node.js)
CV, separate from the full portfolio data. Keep it within two Letter pages at
100% scale, with readable 10.5pt body text and searchable text. Do not copy the
project/service catalog or all certifications into it. MacheTico stays one entry,
with its projects summarized inside it and its independent status explicit.

After editing print content or styles, regenerate and replace both
`public/cv/Kevin-Aguilar-CV-{en,es}.pdf` files before deployment. Export both
languages using browser print
with CSS page size and browser headers/footers disabled. Check the page count,
render every page for visual review, and verify text extraction and links.

### MacheTico backend service evidence

Reviewed the seven companion repositories on December 2, 2026: their READMEs,
architecture documents, service implementations, and test inventories.
The services are grouped under MacheTico in the interactive and printable CV.

| Repository | Scope reflected in the CV |
| --- | --- |
| `../MacheTico-Auth` | Revocable opaque sessions, expiration, scoped grants and introspection |
| `../MacheTico-Catalog` | Products/prices, dated promotions, transactional stock ledger and idempotency |
| `../MacheTico-Subscriptions` | Versioned plans, user/organization entitlements, trials and audited lifecycle |
| `../MacheTico-Images` | Sharp optimization, Cloudinary storage, scoped relations and reconciliation |
| `../MacheTico-WhatsApp` | WAHA sessions, text/images, signed events and explicit reconciliation |
| `../MacheTico-Email` | TLS SMTP delivery, retry reservations and partial/uncertain acceptance |
| `../MacheTico-Payments` | ONVO intents, signed webhooks, event deduplication and reconciliation |

These are implemented independent services with local verification tooling.
The CV does not claim production deployment, consumer migration, live provider
transactions, automatic recurring billing, or exactly-once external delivery.
Protected build and artifact-test workflows are shared engineering work; the
service suites were inspected, not rerun as part of this CV content update.

### Full stack project evidence

Taurus, Megaphone Messenger, Folio (Lawyer-up), and machetico-ui belong to
MacheTico and are nested inside its experience entry, including in the printable
CV. They are not separate employers. The machetico-ui entry includes its npm,
GitHub, and public documentation links. Architectural case studies also attribute
these projects to MacheTico. English and Spanish use the same project records.
Project dates and performance metrics are omitted where not verified.

Content was checked against the local companion repositories on November 23, 2026:

| Project | Implementation and documentation sources | Scope reflected in the CV |
| --- | --- | --- |
| Taurus | `../taurus-api/README.md`, controllers and Socket.IO services; `../taurus-ng-fe/docs/architecture.md` and package manifest | Per-business database deployments, transactions, idempotent checkout, authorized real-time updates, ONVO, Angular Signals |
| Megaphone Messenger | `../megaphone-msgr-api/README.md`, message controller and webhook route; `../megaphone-msgr-ngFE/README.md` and package manifest | Owner/permission-scoped messaging, WAHA and email integrations, media processing, public SSR and private dashboard |
| Folio | `../lawyer-up-BE/README.md`, `docs/architecture.md`, document/case services and package manifest; `../lawyer-up-FE/README.md` and package manifest | Case sharing, document snapshots and versioned templates, PDF/DOCX drafts, revocable sessions, Node SSR release artifacts |

Folio documents are working drafts requiring professional review. Release artifact
generation does not establish that Folio is deployed publicly. Taurus uses separate
business deployments/databases; its description does not imply a shared-database
multi-tenant design. Messaging history records send outcomes without promising
WhatsApp delivery or read confirmation.

---

## 🚀 Automated Deployment with GitHub Actions

`npm run build` obfuscates production JavaScript with `javascript-obfuscator`
before Vite finalizes asset hashes. GitHub Pages uploads only the resulting
`dist` directory. Source maps are disabled; `npm run dev` remains readable.
Property names and browser APIs are preserved, and expensive control-flow and
dead-code transformations are disabled to limit runtime overhead. Obfuscation
makes inspection harder; browser-delivered code and displayed CV data remain
accessible to visitors.

This repository includes a pre-configured GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that builds and deploys the site to **GitHub Pages** on every push to `main`.

### Steps to Publish:

1. **Create a new repository on GitHub**:
   - Go to [GitHub New Repository](https://github.com/new).
   - Name it `cv` or `portfolio` (or `kaguilara.github.io` for a user-root domain).

2. **Connect remote & push**:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages in GitHub settings**:
   - In your GitHub repository, navigate to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **GitHub Actions**.

The workflow will trigger immediately, build the bundle with Node 22, and publish your CV live!

---

## 🛠 Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build & verify TypeScript
npm run build
```

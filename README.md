# Aqua V Water Solutions — Pure Shield Technology

Modern animated website for **Aqua V Water Solutions** (Owner: **Ram**), an RO water purifier sales, service, commercial RO plant, and water softener business serving **Coimbatore, Madhukarai, and Pollachi**.

---

## Project Structure

```text
Aqua V Water Solution/
├── netlify.toml               # Netlify build, SPA redirect, caching & security headers
└── Client/                    # React + Vite + Tailwind CSS v4 + GSAP + Framer Motion + Lenis
    ├── public/
    │   ├── aqua-v-professional-logo/
    │   ├── images/            # Local responsive photos + replacement guide (README.md)
    │   ├── _redirects         # Netlify SPA fallback for manual dist uploads
    │   ├── llms.txt           # Answer Engine / LLM site summary
    │   ├── llms-full.txt      # Full AEO / LLM knowledge base
    │   ├── manifest.webmanifest
    │   ├── robots.txt
    │   └── sitemap.xml
    └── src/
        ├── components/
        │   ├── common/        # Navbar, Footer, Preloader, EnquiryForm, EnquiryPopup, SeoHead
        │   ├── sections/      # Hero, TrustStrip, About, Services, Process, WhyUs, Gallery, etc.
        │   └── text/          # All 18 reusable text animation components
        ├── context/           # LanguageContext
        ├── data/              # Business details, WhatsApp builder, services, testimonials, FAQs
        ├── hooks/             # useReducedMotion, useSiteContent
        ├── lib/               # gsapConfig
        └── pages/             # Home, Services, Gallery, Contact, DevEffects, 404
```

---

## Local Setup & Run

```bash
cd Client
npm install
npm run dev
```
- Website: `http://localhost:5173`
- All 18 Text Effects Showcase: `http://localhost:5173/dev/effects`

---

## Deploy to Netlify

### Option A: GitHub Auto-Deploy (Recommended)
1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Netlify, click **Add new site → Import an existing project** and pick your repo.
3. Netlify reads `netlify.toml` automatically:
   - **Base directory:** `Client`
   - **Build command:** `npm run build`
   - **Publish directory:** `Client/dist`
4. Click **Deploy site**.

### Option B: Manual Drag-and-Drop (`Netlify Drop`)
1. Build locally:
   ```bash
   cd Client
   npm install
   npm run build
   ```
2. Open [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `Client/dist` folder onto the page (`Client/public/_redirects` is already copied into `dist/_redirects` for React Router SPA routes).

### Option C: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## Post-Deploy Domain Checklist
Once your Netlify or custom domain (e.g. `https://aquavwatersolutions.in`) is live, update canonical/sitemap URLs if using a different domain in:
- `Client/index.html`
- `Client/src/components/common/SeoHead.jsx`
- `Client/public/sitemap.xml`
- `Client/public/robots.txt`
- `Client/public/llms.txt`

# Aqua V Water Solutions — Image & Content Replacement Guide

This folder stores the local website photos so the site loads reliably without external CDN failures.
To customize with your real shop, installation, and product photos, replace the files below while keeping the exact filenames (or update the paths in `Client/src/data/siteData.js`).

For maximum speed and Lighthouse 90+ scores, export replacements as **WebP or AVIF** (`<= 180 KB` for cards, `<= 250 KB` for hero) or keep matching dimensions.

## Required Image Replacements

| Filename | Where Used | Recommended Aspect & Dimensions | Unsplash Placeholder Reference |
| :--- | :--- | :--- | :--- |
| `hero-water-1280.jpg` / `-640.jpg` | Full-viewport Hero background & OG social image | Landscape 16:9 (`1600x900`) | Clean water pouring / kitchen glass |
| `ro-purifier-1280.jpg` / `-640.jpg` | Domestic RO + UV + UF + Alkaline Purifier card & Gallery | 4:3 (`1200x900`) | Modern wall-mounted RO purifier in kitchen |
| `ro-plant-softener-1280.jpg` / `-640.jpg` | Commercial RO Plant & Water Softener cards & Gallery | 4:3 (`1200x900`) | Stainless RO plant & softener cylinder |
| `ro-service-1280.jpg` / `-640.jpg` | Technician TDS test, Filter replacement & About/Gallery | 4:3 (`1200x900`) | Technician servicing purifier with TDS meter |
| `water-ripple-texture.svg` | TextMask section title water texture | Vector SVG (`800x400`) | Caustic water surface texture |

## Content to Customize Before Launch
1. **Owner Bio & Shop Photo**: Replace `ro-service-1280.jpg` or add a storefront photo of Ram & Aqua V Water Solutions in Madhukarai.
2. **Real Customer Testimonials**: Update names/areas in `Client/src/data/siteData.js` with verified Coimbatore, Madhukarai & Pollachi customer reviews.
3. **Actual Product Models & Pricing**: Add exact purifier models, storage capacities (10L/12L/15L/25LPH/50LPH/100LPH+), and AMC plan details in `Client/src/data/siteData.js`.
4. **Domain & Canonical URLs**: Update `https://aquavwatersolutions.in` in `Client/index.html`, `Client/public/robots.txt`, and `Client/public/sitemap.xml` once your domain is live.

# THE URBAN SPOON — Modern Restaurant & Café Website

A production-quality, responsive restaurant website crafted with **plain HTML5, CSS3, and Vanilla JavaScript** — designed with an editorial hospitality aesthetic inspired by contemporary food magazines and fine neighbourhood bistros.

> **Portfolio Disclaimer:** *The Urban Spoon* is a fictional restaurant concept built for portfolio demonstration. Contact details, promotional offers, guest testimonials, and form submissions are clearly labelled sample/demo interactions.

---

## Project Structure

```text
restaurent/
├── index.html                  # Semantic HTML5 markup (Sections A–N, SEO, Open Graph, sample JSON-LD)
├── README.md                   # Setup, architecture, customization, and deployment guide
├── assets/
│   ├── icons/
│   │   └── favicon.svg         # Custom SVG brand favicon
│   └── images/                 # 13 locally hosted, progressive-optimized editorial photographs
│       ├── hero-dining.jpg
│       ├── about-interior.jpg
│       ├── about-plating.jpg
│       ├── featured-dish.jpg
│       ├── menu-garlic-bread.jpg
│       ├── menu-bruschetta.jpg
│       ├── menu-mushroom-soup.jpg
│       ├── menu-alfredo-pasta.jpg
│       ├── menu-paneer-sizzler.jpg
│       ├── menu-lava-cake.jpg
│       ├── menu-cheesecake.jpg
│       ├── menu-mint-lemonade.jpg
│       └── menu-cold-coffee.jpg
├── css/
│   └── style.css               # Modular CSS3 design system using custom properties
└── js/
    └── script.js               # Modular Vanilla JavaScript (filtering, lightbox, validation, scroll-spy)
```

---

## Running Locally

No build tools, bundlers, or frameworks are required. Serve the project with any static HTTP server:

### Option 1 — Python 3 (Recommended)
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

### Option 2 — Node.js (`npx serve`)
```bash
npx serve . -l 8000
```

### Option 3 — VS Code Live Server
Open the project folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.

---

## Implemented Features

- **Announcement Bar:** Compact brand-accent banner with quick jump link to the menu.
- **Sticky Editorial Navigation:** Transparent at the top over the hero, transitioning smoothly to translucent cream on scroll, with `IntersectionObserver` active section highlighting and an animated accessible mobile drawer.
- **Full-Width Editorial Hero:** Layered scrim overlay with subtle entrance animations, dining hours summary, dual CTAs, scroll indicator, and a desktop Chef's Signature spotlight card.
- **About / Story Section:** Asymmetric two-column layout with overlapping dual photography and kitchen philosophy highlights.
- **Why Choose Us:** Four numbered hospitality pillars in a ruled editorial grid with crisp inline SVG icons.
- **Interactive Menu (12 Dishes):** Live JavaScript category filtering (`All`, `Starters`, `Main Course`, `Desserts`, `Drinks`), vegetarian indicators, INR (`₹`) dotted-leader pricing, bestseller/chef tags, footer category deep-links, and an accessible **Dish Quick-View Modal** showing larger photography, dietary info, and kitchen notes.
- **Chef's Special Showcase:** High-contrast dark editorial showcase highlighting *Truffle & Wild Mushroom Risotto*.
- **Sample Promotional Offers:** Three clearly labelled demo dining editions (*Weekday Lunch Special*, *Date Night Dining*, *Family Feast*) that prefill reservation notes when clicked.
- **Editorial Gallery & Lightbox:** Asymmetric 12-column desktop mosaic featuring 6 unique photographs with an accessible Lightbox modal (previous/next buttons, keyboard `ArrowLeft`/`ArrowRight`/`Escape`, backdrop close, scroll lock, and focus restoration).
- **Sample Testimonials:** Three hairline-separated editorial demo guest reviews.
- **Reservation Form (Frontend Demo):** Client-side validation for required fields, email format, 10-digit Indian phone numbers (with optional `+91` / `0` prefix), future-only date selection, live **Pre-Submission Booking Summary**, duplicate-submission lock, loading feedback, structured confirmation receipt, and a modular `submitReservationRequest()` integration hook.
- **Contact & Custom Map Placeholder:** Clearly labelled sample Ahmedabad contact information, weekday/weekend hours, demo social links with toast notices, and a bespoke SVG neighborhood map placeholder.
- **Newsletter & Complete Footer:** Demo email validation, dynamic copyright year, menu category links, and dual Back-to-Top controls (footer + floating).
- **Accessibility & Motion Care:** Semantic landmarks, keyboard skip link, visible focus rings, `aria-live` feedback, lazy-loaded below-the-fold imagery, and full `@media (prefers-reduced-motion: reduce)` support.

---

## Frontend Demo Features Requiring a Backend

The following interactions are intentionally implemented as honest client-side demonstrations:

1. **Table Reservation Form (`#reservation-form`):** Validates inputs locally and previews a simulated booking reference. Connect `submitReservationRequest(payload)` in `js/script.js` to a REST API, Formspree, EmailJS, or a restaurant booking platform (e.g., Zomato/EazyDiner/OpenTable widget) for real bookings.
2. **Newsletter Signup (`#newsletter-form`):** Validates email format locally. Wire the form submit handler in `js/script.js` to Mailchimp, ConvertKit, Brevo, or your backend endpoint.
3. **Sample Content:** Promotional offers, testimonials, social links, map placeholder, and Ahmedabad contact details are placeholder data designed to be swapped with a real client's details.

---

## Customization Guide

### 1. Brand Name & Copy
Update occurrences of `THE URBAN SPOON` and editorial copy in `index.html`, including `<title>`, Open Graph tags, and the JSON-LD script block.

### 2. Color Palette & Typography
Edit the CSS custom properties at the top of `css/style.css`:
```css
:root {
  --color-cream: #F8F5EF;
  --color-cream-alt: #EFE9DF;
  --color-dark: #22211F;
  --color-accent: #C65D35;
  --color-brown: #493126;
  --color-white: #FFFFFF;
  --color-muted: #77716B;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'DM Sans', sans-serif;
}
```

### 3. Menu Items & Prices
Inside `index.html` under `#menu-grid`, edit, add, or remove `<article class="menu-card" data-category="...">` blocks. Keep `data-category` aligned with the filter button values (`starters`, `main-course`, `desserts`, `drinks`) and update the counts in `.filter-btn__count`.

### 4. Images & Asset Sources
- **Local Assets (`assets/images/`):** 13 original progressive-optimized JPEGs covering the hero, about photography, Chef's Special risotto, and 9 menu dishes. Replace any file inside `assets/images/` with matching dimensions (recommended 4:3 at ~960px width for menu items, 16:9 at ~1400px+ for the hero).
- **External Photography (Unsplash License):** 3 menu items (*Classic Margherita Pizza*, *Urban Special Burger*, *Grilled Vegetable Platter*) and the 6 gallery scenes are served from [Unsplash](https://unsplash.com) (`images.unsplash.com`) under the free-to-use Unsplash License, using `?auto=format&fit=crop` responsive parameters. You can swap any URL in `index.html` with your own locally hosted client photography at any time.

### 5. Contact Information & Real Map
Update address, phone, email, and social URLs in `#contact` and `#footer` inside `index.html`. To add a live map, replace the `.map-card` SVG inside `#contact` with an embedded Google Maps `<iframe>` or Mapbox container.

---

## Deployment Instructions

Because this is a pure static site (`HTML/CSS/JS`), it deploys in seconds on any static hosting provider:

- **Netlify:** Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect a GitHub repository with an empty build command and publish directory `.`.
- **Vercel:** Run `npx vercel` from the project directory or import the repository in the Vercel dashboard (Framework Preset: `Other`, Output Directory: `.`).
- **GitHub Pages:** Push the project to a GitHub repository, open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
- **Cloudflare Pages:** Connect your repository in Cloudflare Pages with no build command and output directory `/`.

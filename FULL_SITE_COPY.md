# Ceylonka Dubai — Full Website Cursor Prompt (Canonical)

## Overview
Replace all existing website copy, styles, and content with the complete Ceylonka Dubai brand. This is a full site overhaul. Every page, every section, every string should match this specification.

---

## Brand Identity & Design System

### Visual Direction
Warm tropical luxury: candlelit banana-leaf feasts, golden Dubai Marina evenings, rattan textures, terracotta clay pots, and deep coastal greens. Editorial magazine meets intimate island restaurant. Not generic food delivery, not sterile white-box.

### Color Palette (CSS Variables)
```css
:root {
  --color-bg:          #0E0B08;
  --color-surface:     #1A140E;
  --color-surface-2:   #231A11;
  --color-amber:       #C9892A;
  --color-amber-light: #E5A84A;
  --color-cream:       #F5ECD7;
  --color-cream-muted: #B8A98A;
  --color-spice:       #8B2E12;
  --color-leaf:        #3D5A3E;
  --color-leaf-light:  #5A7A5B;
  --color-border:      rgba(201, 137, 42, 0.18);
  --color-overlay:     rgba(14, 11, 8, 0.72);
}
```

### Typography
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

:root {
  --font-display:  'Playfair Display', Georgia, serif;
  --font-editorial:'Cormorant Garamond', Georgia, serif;
  --font-body:     'DM Sans', sans-serif;
}
```

### Design Rules
- Dark backgrounds everywhere (no white pages)
- Amber gold is the only CTA color
- Overlines: editorial font, uppercase, letter-spacing `0.2em`, amber, `0.75rem`
- Main headings: display font, cream
- Body text: body font, cream-muted
- Dividers: `1px` `--color-border`
- Cards/sections: `--color-surface`, subtle amber border
- No pure white usage in design surfaces (cream for readable text on dark)
- Hero grain/noise overlay around 4% opacity
- Card hover glow: `0 0 24px rgba(201,137,42,0.15)`

---

## Global / Shared Components

### Navigation
- Logo: `CEYLONKA`
- Links: `HOME | ABOUT | MENU | SERVICES | GALLERY | OTHER ▾`
- Dropdown: `Chef | Testimonials | Blog | FAQs | Contact Us`
- CTA: `Reserve a Table`
- Behavior: dark transparent + blur, deepens to `--color-bg` on scroll

### Footer
- Brand: `CEYLONKA`
- Tagline: `Sri Lankan Soul. Dubai Marina Heart.`
- Subscribe heading: `Subscribe & Get Unexpected Promos From Us`
- Input placeholder: `Input Your Email`
- Button: `Subscribe Now`
- Hours: `Open Every Day · 11:30am – 11:30pm`
- Address: `Marina Walk, Dubai Marina, Dubai, UAE`
- Phone: `058 899 0082`
- Email: `hello@ceylonkadubai.com`
- Instagram: `@ceylonkadubai`
- Footer links: `Home | About | Menu | Services | Gallery | Chef | Blog | FAQs | Contact`
- Copyright: `© 2026 Ceylonka Dubai. All rights reserved.`

### WhatsApp Floating Button
- Tooltip: `Chat with us on WhatsApp`
- Number: `+971 58 899 0082`
- Style: fixed bottom-right, amber background, pulse animation

### Toast / Success
- Reservation: `Your table is reserved! We'll confirm via WhatsApp shortly. See you at Marina Walk.`
- Contact: `Your message has been sent! Our team will get back to you within 2 hours.`
- Newsletter: `You're in! Exclusive Ceylonka offers are heading your way.`

### Error Messages
- Required: `This field is required.`
- Invalid email: `Please enter a valid email address.`
- Invalid phone: `Please enter a valid UAE phone number.`
- Generic: `Something went wrong. Please call us directly on 058 899 0082.`

---

## Page 1: Homepage
- Hero overline: `SEAFOOD · GRILL · RICE & CURRY`
- Headline line 1: `Where Every Meal`
- Headline line 2: `Becomes a Memory`
- Subtext: `Authentic Sri Lankan flavours meet the warm breeze of Dubai Marina. Every dish is a story — of spice, fire, and the ocean.`
- CTA 1: `Reserve Your Table`
- CTA 2: `Explore Our Menu`

### Feature Pillars
1. `Sri Lankan Soul` — Every recipe is rooted in authentic Ceylon tradition...
2. `Waterfront Dining` — Set on the stunning Dubai Marina Walk...
3. `Chef-Driven Menus` — Crafted fresh daily with the finest ingredients...

### About Teaser
- Overline: `ABOUT CEYLONKA`
- Heading: `More Than a Restaurant, A Culinary Journey`
- Body + Vision as defined in prompt
- CTA: `Our Story →`

### Menu Highlights
- Overline: `MENU HIGHLIGHTS`
- Heading: `Discover Our Signature Creations`
- `Sri Lankan Crab Curry` — `AED 89` (Badge: `SIGNATURE`)
- `Unlimited Seafood Platter` — `AED 149 per person` (Badge: `UNLIMITED`)
- `Chicken Dum Biryani` — `AED 55`
- `Devilled Prawns` — `AED 75`
- CTA: `View Full Menu →`

### New Arrival
- Badge: `NEW ARRIVAL`
- Sub-badge: `Available for a Limited Time`
- Dish: `Truffle King Coconut Noodles`
- CTA: `Try It Today →`

### Offers
- `20% OFF` Weekend Seafood Brunch
- `50% OFF` Second Main Course
- `SAVE 15%` Advance Table Bookings

### Remaining Homepage Sections
- Services teaser (`HOW WE SERVE YOU`)
- Gallery teaser (`OUR GALLERY`)
- Testimonial (Nimesh D. quote)
- Map / Visit Us
- Inline reservation form (`RESERVATIONS`)
- Newsletter strip

---

## Page 2: About
- Title: `About Us`
- Breadcrumb: `Home → About`
- Subtext and full about body per prompt
- Overlines: `ABOUT CEYLONKA`, `VISIT US`, `VALUES`, `MEET THE TEAM`
- Team list (6 chefs)
- Offer banner with code `FRIDAY20`

---

## Page 3: Menu
- Title: `Our Menu`
- Breadcrumb: `Home → Menu`
- Signature cards: 6 dishes with prices
- Category tabs:
  - `Starters & Sides`
  - `Rice & Curry`
  - `Seafood Grill`
  - `Unlimited Specials`
  - `Desserts & Drinks`
- Featured callout: `Grilled Jumbo Prawns` — `AED 95`

---

## Page 4: Reservation
- Title: `Reservation`
- Breadcrumb: `Home → Reservation`
- Heading: `Reserve Your Culinary Experience`
- Form fields:
  - Full Name
  - Phone (UAE)
  - Email
  - Date
  - Time
  - Number of Guests
  - Occasion
  - Special Requests
- Submit: `Confirm Reservation`
- WhatsApp alternative: `058 899 0082`
- Policies and promo (`FRIDAY20`)

---

## Page 5: Services
- Title: `Our Services`
- Breadcrumb: `Home → Services`
- Heading: `How We Serve You Better`
- 9 service blocks exactly as prompt defines

---

## Page 6: Gallery
- Title: `Our Gallery`
- Breadcrumb: `Home → Gallery`
- Heading: `Moments Worth Capturing`
- Filters:
  - `All`
  - `Plated Dish Artistry`
  - `Dining Room & Marina Patio`
  - `Kitchen Action Shots`
  - `Guest Celebration Photos`

---

## Page 7: Contact
- Title: `Contact Us`
- Breadcrumb: `Home → Contact Us`
- Heading: `Drop Us a Line`
- Contact details:
  - `hello@ceylonkadubai.com`
  - `058 899 0082`
  - `Marina Walk, Dubai Marina, Dubai, UAE`
  - `wa.me/971588990082`
  - `@ceylonkadubai`
- Form fields: Name, Email, Phone, Subject, Message
- Button: `Send Message`

---

## Page 8: Chef
- Title: `Meet Our Chef`
- Breadcrumb: `Home → Chef`
- Chef profile: `Chef Roshan Perera`
- Pull quote as provided
- Team heading: `Meet the Culinary Artists Behind Your Meal`

---

## Page 9: FAQ
- Title: `Frequently Asked Questions`
- Breadcrumb: `Home → FAQs`
- Sections:
  - Reservations & Dining
  - Menu & Dietary
  - Private Events & Catering
- Q/A content exactly per prompt

---

## Page 10: Blog
- Title: `Our Blog`
- Breadcrumb: `Home → Blog`
- Overline: `LATEST INSIGHTS & TIPS`
- Heading: `Culinary Stories & Seasonal Insights`
- Card layout: image, category, title, date, excerpt, `Read More →`

---

## Page 11: Single Blog Post (Sample)
- Category: `Recipes & Techniques`
- Title: `How to Make Authentic Sri Lankan Crab Curry at Home`
- Author: `Chef Roshan Perera`
- Related:
  - `The Art of Kottu Roti`
  - `Watalappan — The Forgotten Sri Lankan Dessert`
  - `A Guide to Sri Lankan Spices`

---

## Page 12: Testimonials
- Title: `Testimonials`
- Breadcrumb: `Home → Testimonials`
- Heading: `Guest Experiences Worth Sharing`
- Ratings bar:
  - Google `4.8 / 5`
  - TripAdvisor `4.5 / 5`
  - Zomato `4.7 / 5`
- Testimonial cards with amber quote mark + platform badges

---

## Page 13: 404
- Visual: `4🍜4`
- Headline: `Oops! This Page Isn't On Our Menu`
- Subtext: `Looks like this dish doesn't exist. Let's take you somewhere delicious.`
- CTA 1: `Return to Homepage`
- CTA 2: `View Our Menu →`

---

## Component Specs

### Buttons
```css
.btn-primary {
  background: var(--color-amber);
  color: #0E0B08;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 32px;
  border-radius: 2px;
  border: none;
  transition: background 0.2s, transform 0.15s;
}
.btn-primary:hover {
  background: var(--color-amber-light);
  transform: translateY(-1px);
}
.btn-ghost {
  background: transparent;
  color: var(--color-cream);
  border: 1px solid var(--color-border);
}
.btn-ghost:hover {
  border-color: var(--color-amber);
  color: var(--color-amber);
}
```

### Overline
```css
.overline {
  font-family: var(--font-editorial);
  font-size: 0.75rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--color-amber);
  display: block;
  margin-bottom: 12px;
}
```

### Card
```css
.card {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  overflow: hidden;
  transition: box-shadow 0.3s, transform 0.2s;
}
.card:hover {
  box-shadow: 0 8px 32px rgba(201, 137, 42, 0.12);
  transform: translateY(-3px);
}
```

### Price
```css
.price {
  font-family: var(--font-editorial);
  font-size: 1.1rem;
  color: var(--color-amber);
  font-weight: 600;
}
```

### Hero Grain Overlay
```css
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,...");
  opacity: 0.04;
  pointer-events: none;
}
```

---

## Animations
- Hero headline stagger fade-up
- Section heading fade-up on enter
- Card stagger on enter
- Nav blur/darken after 80px scroll
- Button hover translateY(-1px)
- Gallery scale(1.03) on hover
- WhatsApp pulse loop
- Subtle page fade/slide transitions

---

## SEO Meta

### Homepage
- Title: `Ceylonka Dubai — Authentic Sri Lankan Restaurant at Dubai Marina`
- Description: `Experience authentic Sri Lankan cuisine at Ceylonka, Marina Walk, Dubai Marina. Seafood, grill, rice & curry with stunning waterfront views. Reserve your table today.`

### About
- Title: `About Ceylonka — Our Story | Dubai Marina`
- Description: `Born in Sri Lanka, grown in Dubai. Discover the story behind Ceylonka's authentic island cuisine and warm hospitality at Marina Walk.`

### Menu
- Title: `Our Menu — Sri Lankan Seafood, Grill & Curry | Ceylonka Dubai`
- Description: `Explore Ceylonka's full menu — from Sri Lankan Crab Curry to Unlimited Seafood Platters. Fresh, authentic, and crafted daily.`

### Reservation
- Title: `Reserve Your Table | Ceylonka Dubai Marina`
- Description: `Book your table at Ceylonka Dubai Marina. Instant confirmation, no booking fees, free cancellation within 24 hours.`

---

## Contact & Business Details (Use Everywhere)
- Restaurant name: `CEYLONKA`
- Location: `Marina Walk, Dubai Marina, Dubai, UAE`
- Phone: `058 899 0082` / `+971 58 899 0082`
- Email: `hello@ceylonkadubai.com`
- Instagram: `@ceylonkadubai`
- WhatsApp: `wa.me/971588990082`
- Facebook: `Ceylonka`
- Hours: `Open Every Day, 11:30am – 11:30pm`
- Parking: `Free parking available nearby`

---

This file is the canonical content and style prompt reference for Ceylonka Dubai.

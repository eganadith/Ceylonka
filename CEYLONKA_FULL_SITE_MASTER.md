# Ceylonka Dubai — Full Website Master Copy (Verbatim)

## OVERVIEW
Replace ALL existing website copy, styles, and content with the complete Ceylonka Dubai brand. This is a full site overhaul. Every page, every section, every string must match what is defined below.

---

## BRAND IDENTITY & DESIGN SYSTEM

### Visual Direction
The aesthetic is warm tropical luxury — think candlelit banana-leaf feasts, golden Dubai Marina evenings, rattan textures, terracotta clay pots, and the deep greens of a Sri Lankan coast. Think editorial magazine meets intimate island restaurant. NOT generic food delivery. NOT sterile white-box.

### Color Palette (CSS Variables)
```css
:root {
  --color-bg:          #0E0B08;   /* Deep charcoal-black, almost espresso */
  --color-surface:     #1A140E;   /* Rich dark brown surface */
  --color-surface-2:   #231A11;   /* Slightly lighter card surface */
  --color-amber:       #C9892A;   /* Primary gold/amber — buttons, accents */
  --color-amber-light: #E5A84A;   /* Hover states, highlights */
  --color-cream:       #F5ECD7;   /* Primary text on dark */
  --color-cream-muted: #B8A98A;   /* Subtext, captions */
  --color-spice:       #8B2E12;   /* Deep red-brown — Sri Lankan chili */
  --color-leaf:        #3D5A3E;   /* Muted forest green — banana leaf */
  --color-leaf-light:  #5A7A5B;   /* Lighter green accent */
  --color-border:      rgba(201, 137, 42, 0.18); /* Subtle amber border */
  --color-overlay:     rgba(14, 11, 8, 0.72);
}
```

### Typography
```css
/* Import these Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

:root {
  --font-display:  'Playfair Display', Georgia, serif;       /* Headlines */
  --font-editorial:'Cormorant Garamond', Georgia, serif;     /* Pull quotes, overlines */
  --font-body:     'DM Sans', sans-serif;                    /* Body, nav, buttons */
}
```

### Design Rules
- Dark backgrounds everywhere. No white pages.
- Amber gold is the ONLY CTA color — all buttons use `--color-amber`.
- Overlines (small uppercase labels above headings) use `--font-editorial`, letter-spacing `0.2em`, `--color-amber`, font-size `0.75rem`.
- Main headings use `--font-display`, `--color-cream`.
- Body text uses `--font-body`, `--color-cream-muted`.
- Decorative dividers: thin 1px lines in `--color-border`.
- Cards and sections: `--color-surface` background, subtle amber border.
- No pure white (`#fff`) anywhere. Cream only.
- Grain/noise texture overlay on hero sections at ~4% opacity for depth.
- Hover states on cards: slight amber glow `box-shadow: 0 0 24px rgba(201,137,42,0.15)`.

---

## GLOBAL / SHARED COMPONENTS

### Navigation Bar
- Logo: CEYLONKA (Playfair Display, cream, tracked slightly)
- Nav links: HOME | ABOUT | MENU | SERVICES | GALLERY | OTHER ▾
- Dropdown under OTHER: Chef | Testimonials | Blog | FAQs | Contact Us
- CTA Button (right): Reserve a Table → amber filled button, rounded pill
- Background: dark transparent, blurs to `--color-bg` on scroll

### Footer
- Brand: CEYLONKA
- Tagline: Sri Lankan Soul. Dubai Marina Heart.
- Subscribe heading: Subscribe & Get Unexpected Promos From Us
- Email input placeholder: Input Your Email
- Subscribe button: Subscribe Now
- Opening Hours: Open Every Day · 11:30am – 11:30pm
- Address: Marina Walk, Dubai Marina, Dubai, UAE
- Phone: 058 899 0082
- Email: hello@ceylonkadubai.com
- Instagram: @ceylonkadubai
- Footer links: Home | About | Menu | Services | Gallery | Chef | Blog | FAQs | Contact
- Copyright: © 2026 Ceylonka Dubai. All rights reserved.

### WhatsApp Floating Button
- Tooltip: Chat with us on WhatsApp
- Number: +971 58 899 0082
- Style: Fixed bottom-right, amber background, WhatsApp icon, pulse animation

### Toast / Success Messages
- Reservation success: "Your table is reserved! We'll confirm via WhatsApp shortly. See you at Marina Walk."
- Contact success: "Your message has been sent! Our team will get back to you within 2 hours."
- Newsletter success: "You're in! Exclusive Ceylonka offers are heading your way."

### Error Messages
- Required field: "This field is required."
- Invalid email: "Please enter a valid email address."
- Invalid phone: "Please enter a valid UAE phone number."
- Generic error: "Something went wrong. Please call us directly on 058 899 0082."

---

## PAGE 1: HOMEPAGE

### Hero Section
- Background: Full-screen atmospheric photo/video of Dubai Marina waterfront dining at dusk
- Grain overlay: yes
- Overline: SEAFOOD · GRILL · RICE & CURRY
- Headline line 1: Where Every Meal
- Headline line 2: Becomes a Memory
- (Line 2 in Playfair italic, slight amber accent on "Memory")
- Subtext: Authentic Sri Lankan flavours meet the warm breeze of Dubai Marina. Every dish is a story — of spice, fire, and the ocean.
- CTA 1: Reserve Your Table (amber filled)
- CTA 2: Explore Our Menu (ghost/outline)
- Scroll indicator: thin amber arrow or animated scroll line

### 3 Feature Pillars
Layout: 3 equal columns, each with an icon, title, and text. Thin amber vertical dividers between.

#### Pillar 1
- Icon: flame / clay pot
- Title: Sri Lankan Soul
- Text: Every recipe is rooted in authentic Ceylon tradition — from our slow-cooked curries to our signature coconut-infused seafood.

#### Pillar 2
- Icon: marina / waves
- Title: Waterfront Dining
- Text: Set on the stunning Dubai Marina Walk, every table comes with a view and an ambience unlike anywhere else in the city.

#### Pillar 3
- Icon: chef hat / knife
- Title: Chef-Driven Menus
- Text: From seafood platters to unlimited Sunday feasts, our menu is crafted fresh daily with the finest ingredients from land and sea.

### About Teaser
- Overline: ABOUT CEYLONKA
- Heading: More Than a Restaurant, A Culinary Journey
- Body: Ceylonka brings the heart of Sri Lanka to the shores of Dubai Marina. We are a celebration of island cooking — bold spices, fresh catch, banana-leaf feasts, and the warmth of a culture that lives through its food.
- Vision: To become Dubai's most beloved destination for authentic Sri Lankan dining — where every guest feels the warmth of Ceylon hospitality and leaves with a story worth telling.
- CTA: Our Story → (text link, amber)
- Layout: 50/50 split — text left, atmospheric image right (or reversed)

### Menu Highlights — Signature Creations
- Section overline: MENU HIGHLIGHTS
- Section heading: Discover Our Signature Creations

Cards (horizontal scroll on mobile, 2-col grid on desktop):

Card 1:
- Name: Sri Lankan Crab Curry
- Price: AED 89
- Description: Fresh Dungeness crab slow-cooked in a rich coconut and pandan leaf curry — a Ceylonka signature.
- Badge: SIGNATURE

Card 2:
- Name: Unlimited Seafood Platter
- Price: AED 149 per person
- Description: Prawns, crabs, mussels, and calamari piled high on a banana leaf. Unlimited. Unforgettable.
- Badge: UNLIMITED

Card 3:
- Name: Chicken Dum Biryani
- Price: AED 55
- Description: Sri Lankan wedding-style dum biryani, slow-cooked in a sealed pot with saffron, whole spices, and love.

Card 4:
- Name: Devilled Prawns
- Price: AED 75
- Description: Tiger prawns tossed in a fiery, tangy Ceylon devilled sauce — bold, unapologetic, and perfect with rice.

- CTA: View Full Menu →

### New Arrival Spotlight
- Background: dark with subtle amber gradient glow
- Badge: NEW ARRIVAL (amber pill)
- Sub-badge: Available for a Limited Time
- Dish name: Truffle King Coconut Noodles
- Description: Our boldest new creation — silky egg noodles in a truffle-infused coconut broth, topped with crispy shallots and a soft-boiled Ceylon tea egg.
- CTA: Try It Today →

### Exclusive Offers
- Section heading: Exclusive Offers Just for You

Offer 1:
- Badge: 20% OFF
- Title: Weekend Seafood Brunch
- Detail: Every Friday & Saturday, 12pm–4pm

Offer 2:
- Badge: 50% OFF
- Title: Second Main Course
- Detail: Valid for dine-in tables of 2 or more

Offer 3:
- Badge: SAVE 15%
- Title: Advance Table Bookings
- Detail: Book 48 hours ahead and save on your entire bill

### Services Teaser
- Overline: HOW WE SERVE YOU
- Heading: Experiences Beyond the Plate

4 icon blocks:
1. Dine-In Restaurant — Waterfront tables with stunning Marina views
2. Private Dining Events — Customised menus for your celebrations
3. Full Takeout & Delivery — Fresh Sri Lankan flavours at your door
4. Chef's Table Experience — An intimate, curated meal by our head chef

### Gallery Teaser
- Overline: OUR GALLERY
- Heading: Moments Worth Capturing
- Subtext: Every visit to Ceylonka is a story in the making. From candlelit dinners by the Marina to laughter-filled weekend brunches, here are some of the moments our guests have shared.
- Layout: Masonry/grid of 6 preview images
- CTA: View Our Gallery →

### Testimonial
- Layout: Full-width dark section, centered
- Star rating: ★★★★★ (amber stars)
- Quote: "Ceylonka is the most authentic Sri Lankan dining experience I've had outside of Colombo. The crab curry alone is worth the trip to Dubai Marina."
- Attribution: — Nimesh D., Verified Diner

### Map / Visit Us
- Heading: Your Next Great Meal Awaits
- Address: Marina Walk, Dubai Marina, Dubai, UAE
- Hours: Open Every Day: 11:30am – 11:30pm
- Phone: 058 899 0082
- Note: Free parking available nearby
- Embed: Google Maps embed of Marina Walk, Dubai Marina

### Book Your Table (Inline Form)
- Overline: RESERVATIONS
- Heading: Book Your Table in Seconds
- Body: Secure your spot at Dubai Marina's favourite Sri Lankan table. No booking fees, instant confirmation, free cancellation within 24 hours.
- Trust badges: ✓ Instant Confirmation ✓ No Booking Fees ✓ Free Cancellation Within 24 Hours
- Form fields: Full Name | Phone (UAE) | Date | Time | Party Size | Special Requests
- Button: Confirm Reservation (amber, full-width)

### Newsletter
- Heading: Subscribe & Get Unexpected Promos From Us
- Input placeholder: Input Your Email
- Button: Subscribe Now

---

## PAGE 2: ABOUT

### Hero
- Page title: About Us
- Breadcrumb: Home → About
- Subtext: Born in the heart of Sri Lanka. Grown in the soul of Dubai Marina. Ceylonka is where every table tells a story.
- Background: Atmospheric image of the restaurant interior or Marina view

### About Ceylonka (Main Section)
- Overline: ABOUT CEYLONKA
- Heading: More Than a Restaurant, A Culinary Journey
- Body: Ceylonka Dubai was born from a simple but powerful idea: bring the true, uncompromised taste of Sri Lanka to the heart of Dubai Marina. We didn't come to reinvent the cuisine. We came to honour it — every spice blend, every slow simmer, every banana leaf laid with care.
- Vision: To be the most authentic Sri Lankan dining destination in the UAE — a place where the warmth of island hospitality meets the glamour of Dubai.

Accordion items:
1. Heritage Recipe Collection — Recipes passed down through generations, preserved with care
2. Locally Sourced Ingredients — The freshest catch and produce, sourced daily
3. Community Gathering Place — A space where cultures meet over food and story

### Visit Us
- Overline: VISIT US
- Heading: Come and Chill at Ceylonka Dubai Marina
- Body: Find us on the beautiful Marina Walk, steps from the water, with views that make every meal feel like a celebration.
- Address: Marina Walk, Dubai Marina, Dubai, UAE
- Hours: Open Daily: 11:30am – 11:30pm
- Phone: 058 899 0082
- Parking: Free parking available for all guests

### Values
- Overline: VALUES
- Heading: More Than Food, It's Our Commitment
- Value 1: Quality First — Every dish leaves our kitchen meeting the highest standard. No shortcuts, ever.
- Value 2: Authentic Hospitality — We treat every guest like family — with warmth, attentiveness, and pride.
- Value 3: Sustainable Sourcing — We choose suppliers who respect the ocean and the land, so every bite means something.

### Meet the Team
- Overline: MEET THE TEAM
- Heading: Meet the Culinary Artists Behind Your Meal
1. Chef Roshan Perera — Executive Chef
2. Chef Dilshan Fernando — Sous Chef
3. Chef Kasun Jayawardena — Grill Chef
4. Chef Nayomi Silva — Pastry & Desserts
5. Chef Buddhika Rathnayake — Sauces & Curries
6. Chef Sachini Wickramasinghe — Brunch & Breakfast

### Special Offer Banner
- Badge: SPECIAL OFFER
- Heading: Limited Time Friday Special — 20% Off
- Promo code: FRIDAY20
- CTA: Claim Your Discount →

---

## PAGE 3: MENU

### Hero
- Page title: Our Menu
- Breadcrumb: Home → Menu
- Subtext: From the depths of the Indian Ocean to the open grill of Dubai Marina — every plate is a journey.

### Signature Highlights
- Overline: CHEF'S SIGNATURES
- Layout: Horizontal scroll cards with price tags
1. Sri Lankan Crab Curry — AED 89
2. Unlimited Seafood Platter — AED 149 pp
3. Chicken Dum Biryani — AED 55
4. Devilled Prawns — AED 75
5. Grilled Jumbo Prawns — AED 95
6. Kottu Roti (Chicken) — AED 48

### Full Menu (Tabbed/Categorised)
- Starters & Sides
- Rice & Curry
- Seafood Grill
- Unlimited Specials
- Desserts & Drinks

Featured dish callout:
- Name: Grilled Jumbo Prawns
- Description: Marinated overnight in a blend of Ceylon spices and coconut cream, grilled to perfection over open flame. Served with pol sambol and string hoppers.
- Price: AED 95

---

## PAGE 4: RESERVATION

### Hero
- Page title: Reservation
- Breadcrumb: Home → Reservation
- Heading: Reserve Your Culinary Experience

### Booking Form
- Section heading: Book Your Table in Seconds
- Fields: Full Name | Phone (UAE) | Email | Date | Time | Number of Guests | Occasion (Birthday / Anniversary / Business / Casual / Other) | Special Requests
- Submit button: Confirm Reservation
- WhatsApp alternative: Or message us on WhatsApp: 058 899 0082

### Policies
- Section heading: Reservation Policies and Common Questions
- Promo code mention: Use code FRIDAY20 for 20% off on Fridays
- Reservations can be cancelled free of charge within 24 hours
- For groups of 8+, please call us directly on 058 899 0082
- Weekend and holiday bookings are subject to availability
- We accommodate all dietary requirements with advance notice

---

## PAGE 5: SERVICES

### Hero
- Page title: Our Services
- Breadcrumb: Home → Services
- Main heading: How We Serve You Better

### Service Blocks
1. Dine-In Restaurant Service  
   Waterfront seating on the Marina Walk with stunning views. Walk-ins welcome, reservations recommended.
2. Private Dining Events  
   Host your celebration in a beautifully set private space. Custom menus, florals, and full event management.
3. Full-Service Catering  
   Sri Lankan feasts brought to your venue. From intimate gatherings to large corporate events.
4. Takeout & Delivery  
   Our full menu, delivered fresh to your door. Order direct for the best experience.
5. Corporate Meal Programs  
   Tailored dining solutions for businesses, teams, and recurring orders. Contact us for pricing.
6. Chef's Table Experience  
   An intimate, curated multi-course meal crafted and served personally by our Executive Chef.
7. Cooking Classes  
   Learn the art of Sri Lankan cuisine from our chefs. Available for groups by appointment.
8. Special Dietary Programs  
   Vegan, halal, gluten-free, and allergy-conscious menus available. Just let us know.
9. Special Event Reservation  
   Planning a birthday, engagement, or team outing? Let us create the perfect setting.

---

## PAGE 6: GALLERY

### Hero
- Page title: Our Gallery
- Breadcrumb: Home → Gallery
- Heading: Moments Worth Capturing

### Gallery Grid
- All
- Plated Dish Artistry
- Dining Room & Marina Patio
- Kitchen Action Shots
- Guest Celebration Photos
- Layout: Masonry grid, images clickable to lightbox
- Hover: subtle amber overlay, no labels

---

## PAGE 7: CONTACT

### Hero
- Page title: Contact Us
- Breadcrumb: Home → Contact Us
- Heading: Drop Us a Line

### Contact Details
- Email: hello@ceylonkadubai.com
- Phone: 058 899 0082
- Address: Marina Walk, Dubai Marina, Dubai, UAE
- WhatsApp: wa.me/971588990082
- Instagram: @ceylonkadubai

### Contact Form
- Fields: Name | Email | Phone | Subject | Message
- Button: Send Message

---

## PAGE 8: CHEF

### Hero
- Page title: Meet Our Chef
- Breadcrumb: Home → Chef

### Chef Profile — Roshan Perera
- Title: Executive Chef
- Quote: "Cooking is how I remember home. Every curry I make carries the memory of rain on a tin roof, spice on my fingers, and my grandmother watching from the doorway."
- Attribution: — Chef Roshan Perera

### Full Team Grid
- Heading: Meet the Culinary Artists Behind Your Meal
- Same 6 chefs as About page, expanded with longer bios

---

## PAGE 9: FAQ

### Hero
- Page title: Frequently Asked Questions
- Breadcrumb: Home → FAQs

### Reservations & Dining
- Q: How do I make a reservation?
- A: You can book directly through our website, call us on 058 899 0082, or message us on WhatsApp.
- Q: Do you accept walk-ins?
- A: Yes! We welcome walk-ins, though reservations are recommended, especially on weekends.
- Q: Is there a cancellation policy?
- A: Free cancellation up to 24 hours before your booking. No fees, no fuss.
- Q: Do you have outdoor seating?
- A: Yes — our Marina Walk patio is one of the best spots in Dubai for al fresco dining.

### Menu & Dietary
- Q: Is your menu halal?
- A: Yes. All our meat and poultry is 100% halal certified.
- Q: Do you have vegetarian or vegan options?
- A: Absolutely. We have dedicated plant-based dishes and can adapt most items on request.
- Q: What is the Unlimited Seafood Platter?
- A: Prawns, crabs, mussels, and calamari served unlimited on a banana leaf for AED 149 per person. It's our most popular dish.

### Private Events & Catering
- Q: Can I book Ceylonka for a private event?
- A: Yes! We offer full private dining setup. Contact us at hello@ceylonkadubai.com or call 058 899 0082.
- Q: Do you cater outside the restaurant?
- A: Yes, we offer full-service catering for events across Dubai. Get in touch to discuss your requirements.

---

## PAGE 10: BLOG

### Hero
- Page title: Our Blog
- Breadcrumb: Home → Blog
- Overline: LATEST INSIGHTS & TIPS
- Heading: Culinary Stories & Seasonal Insights

### Blog Grid
- Card layout: Image, category tag, title, date, short excerpt, Read More →
- Featured post at top (larger card)

---

## PAGE 11: SINGLE BLOG POST (Sample)

- Category tag: Recipes & Techniques
- Title: How to Make Authentic Sri Lankan Crab Curry at Home
- Author: Chef Roshan Perera
- Date: [dynamic]
- Related:
  - The Art of Kottu Roti
  - Watalappan — The Forgotten Sri Lankan Dessert
  - A Guide to Sri Lankan Spices

---

## PAGE 12: TESTIMONIALS

### Hero
- Page title: Testimonials
- Breadcrumb: Home → Testimonials
- Heading: Guest Experiences Worth Sharing

### Ratings Bar
- Google Reviews: ★ 4.8 / 5
- TripAdvisor: ★ 4.5 / 5
- Zomato: ★ 4.7 / 5

### Testimonial Cards
- Large quote mark (amber)
- Review text in Cormorant Garamond italic
- Attribution in DM Sans
- Star rating per card
- Platform badge (Google / TripAdvisor / Zomato)

---

## PAGE 13: 404 PAGE

- Visual: 4🍜4
- Headline: Oops! This Page Isn't On Our Menu
- Subtext: Looks like this dish doesn't exist. Let's take you somewhere delicious.
- CTA: Return to Homepage
- Secondary CTA: View Our Menu →

---

## COMPONENT SPECIFICATIONS

### Buttons
```css
/* Primary (amber filled) */
.btn-primary {
  background: var(--color-amber);
  color: #0E0B08;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 32px;
  border-radius: 2px;  /* subtle, not pill */
  border: none;
  transition: background 0.2s, transform 0.15s;
}
.btn-primary:hover {
  background: var(--color-amber-light);
  transform: translateY(-1px);
}

/* Ghost/outline */
.btn-ghost {
  background: transparent;
  color: var(--color-cream);
  border: 1px solid var(--color-border);
  /* same padding/font as primary */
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

### Cards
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

### Price Tag
```css
.price {
  font-family: var(--font-editorial);
  font-size: 1.1rem;
  color: var(--color-amber);
  font-weight: 600;
}
```

### Section Spacing
- Mobile: padding 64px 24px
- Desktop: padding 96px 80px (or 120px 120px for hero sections)
- Max content width: 1200px, centered

### Grain Texture Overlay
```css
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,..."); /* noise SVG */
  opacity: 0.04;
  pointer-events: none;
}
```

---

## ANIMATION GUIDELINES
- Hero headline: stagger fade-up on load (0.1s delay per line)
- Section headings: fade-up on scroll-enter
- Cards: fade-up staggered on scroll-enter
- Nav: blur/darken on scroll past 80px
- Buttons: subtle translateY(-1px) on hover
- Gallery images: scale(1.03) on hover
- WhatsApp button: pulse animation (opacity 0.6 → 1, scale 1 → 1.05, 2s loop)
- Page transitions: fade or slide-up

---

## CONTENT STRINGS — COMPLETE REFERENCE

### Success / Toast Messages
- reservation_success: "Your table is reserved! We'll confirm via WhatsApp shortly. See you at Marina Walk."
- contact_success: "Your message has been sent! Our team will get back to you within 2 hours."
- newsletter_success: "You're in! Exclusive Ceylonka offers are heading your way."

### Validation Errors
- required: "This field is required."
- invalid_email: "Please enter a valid email address."
- invalid_phone: "Please enter a valid UAE phone number."
- server_error: "Something went wrong. Please call us directly on 058 899 0082."

### SEO Meta (per page)
Homepage:
- title: "Ceylonka Dubai — Authentic Sri Lankan Restaurant at Dubai Marina"
- description: "Experience authentic Sri Lankan cuisine at Ceylonka, Marina Walk, Dubai Marina. Seafood, grill, rice & curry with stunning waterfront views. Reserve your table today."

About:
- title: "About Ceylonka — Our Story | Dubai Marina"
- description: "Born in Sri Lanka, grown in Dubai. Discover the story behind Ceylonka's authentic island cuisine and warm hospitality at Marina Walk."

Menu:
- title: "Our Menu — Sri Lankan Seafood, Grill & Curry | Ceylonka Dubai"
- description: "Explore Ceylonka's full menu — from Sri Lankan Crab Curry to Unlimited Seafood Platters. Fresh, authentic, and crafted daily."

Reservation:
- title: "Reserve Your Table | Ceylonka Dubai Marina"
- description: "Book your table at Ceylonka Dubai Marina. Instant confirmation, no booking fees, free cancellation within 24 hours."

---

## CONTACT & BUSINESS DETAILS (Use everywhere consistently)
- Restaurant name: CEYLONKA
- Location: Marina Walk, Dubai Marina, Dubai, UAE
- Phone: 058 899 0082 / +971 58 899 0082
- Email: hello@ceylonkadubai.com
- Instagram: @ceylonkadubai
- WhatsApp: wa.me/971588990082
- Facebook: Ceylonka
- Hours: Open Every Day, 11:30am – 11:30pm
- Parking: Free parking available nearby

---

End of full site master copy.

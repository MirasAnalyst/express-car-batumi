# Express Car Batumi — Website

A gorgeous, modern, fully-responsive landing site for **Express Car Batumi**, a premium car-rental agency on the Black Sea coast of Georgia (Instagram: [@express_car_batumi](https://www.instagram.com/express_car_batumi/)).

Zero build step. Zero dependencies. Just open `index.html`.

## ✨ Features
- **Bilingual EN / RU toggle** (remembers your choice) — built for Batumi's international + Russian-speaking tourists
- **Animated hero** with kinetic headline, parallax gradient mesh & custom cursor
- **Live fleet** with category filters, hover zoom and one-tap WhatsApp booking
- **Animated stat counters**, marquee brand strip, scroll-reveal everywhere
- **Quick-booking + full contact form** that opens a pre-filled WhatsApp message
- **Floating WhatsApp button**, magnetic buttons, 3D tilt cards
- Fully **responsive** + respects `prefers-reduced-motion` for accessibility

## 🚀 Run it
```bash
# any static server works, e.g.
python3 -m http.server 5173
# then open http://localhost:5173
```
Or just double-click `index.html`.

## 🔧 Customize before launch
Search & replace these placeholders:
- **Phone / WhatsApp:** `995500000000` → real number (in `index.html` + `script.js`)
- **Prices, cars, photos:** edit the `CARS` array in `script.js`
- **Reviews:** edit the `REVIEWS` array in `script.js`
- Car photos currently load from Unsplash — swap `img` URLs for your own shots for an authentic look.

## 🎨 Theme
Premium dark + gold/teal accents (Black Sea vibe). Tune colors in the `:root` block of `styles.css`.

## 📁 Files
```
index.html   — markup & content
styles.css   — design system, layout, animations
script.js    — i18n, fleet/reviews data, all interactions
```

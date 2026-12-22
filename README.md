# Aurum Kitchen

![Aurum Kitchen — the site scrolling itself, from the hero to the footer](docs/preview.gif)


A three-page restaurant site cooked in warm colour and real photography: charcoal grill, twenty-two dishes, and a table reservation flow that fills in as you choose.

**Live demo:** https://sabernasser-stack.github.io/aurum-kitchen/

![Aurum Kitchen home page](docs/preview.png)

## What this is

A **self-built demo by Eng Saber**, made to show front-end and interface work. Aurum Kitchen is an invented restaurant: the dishes, the prices and the address are made up, and the reservation form does not send anything anywhere. The photographs are real, from Unsplash, credited in [CREDITS.md](CREDITS.md). It is not client work.

## What it demonstrates

- **Three real pages** on one stylesheet and one navigation: `index.html`, `menu.html`, `reserve.html`.
- **A hero that moves**: three photographs crossfading on a slow zoom, with clickable progress dots, a drift animation that respects `prefers-reduced-motion`, and a gradient that keeps the headline readable over any of them.
- **Food that responds**: dish cards lift, zoom their photograph and slide in a description on hover; on a touch screen the same card opens on tap, and closes when you tap another.
- **Scroll-driven reveals**: sections fade and rise as they come into view, with a safety timer so nothing can ever stay hidden if the observer never fires.
- **Parallax** on the story photograph and the reservation band, driven by one `requestAnimationFrame` loop rather than a scroll handler per element.
- **A menu that filters and searches**: 22 dishes, filter by course, search across dish names, descriptions and tags, with a live result count and an empty state.
- **A hover preview**: on desktop, pointing at a dish with a photograph swaps it into a sticky preview panel; on mobile the thumbnail sits in the row.
- **A reservation flow**: fourteen days of dates, half-hour slots, party size, validation, and a summary that fills in as you type, ending in a confirmation panel that says plainly that nothing was booked.
- **Warm palette instead of black and gold**: cream paper, char, saffron, ember, tomato and herb, with every colour in one place at the top of the stylesheet.
- **Fast on a phone**: eleven photographs, each in three WebP widths (1400/700/400) with `srcset` and `sizes`, lazy-loaded below the fold, the hero preloaded, and explicit `width`/`height` on every image so the layout does not jump. The whole image folder is 1.6 MB.
- **Responsive to 390px**: single-column cards, a slide-down drawer, 44px tap targets.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Moving hero, the three signature plates, the room and the grill story, an evening gallery, the reservation band |
| `menu.html` | 22 dishes with course filters, search, flame tags, photographs and the sticky preview panel |
| `reserve.html` | Reservation form with validation and a live summary, house rules, confirmation state |

## Screenshots

| Home, desktop | Home, 390px |
| --- | --- |
| ![Home](docs/preview.png) | ![Home on a phone](docs/preview-mobile.png) |

| Menu, desktop | Reservation, desktop |
| --- | --- |
| ![Menu](docs/menu.png) | ![Reservation](docs/reserve.png) |

| Menu, 390px | Reservation, 390px |
| --- | --- |
| ![Menu on a phone](docs/menu-mobile.png) | ![Reservation on a phone](docs/reserve-mobile.png) |

## Files

```
index.html          home page
menu.html           the menu, filters, search, preview panel
reserve.html        reservation form and live summary
css/styles.css      all styling, one file, palette in custom properties
js/site.js          hero slideshow, sticky header, drawer, reveals, tap cards, parallax
js/menu.js          menu data, filtering, search, hover preview
js/reserve.js       date range, time slots, validation, summary, confirmation
img/                eleven photographs, three WebP widths each
docs/               screenshots used in this README
CREDITS.md          every photograph with its photographer and licence
```

## Run it locally

No build step and no dependencies:

```bash
python3 -m http.server 8000
```

## Notes

- Photography: Unsplash License, free for commercial use, attribution not required but given in [CREDITS.md](CREDITS.md).
- Fonts: Fraunces and Inter from Google Fonts. Everything else is hand-written HTML, CSS and vanilla JavaScript.
- Prices are in euro and are invented. The demo banner at the top of every page says so.

---

Built by **Eng Saber** — front-end developer and UI designer.
[Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)

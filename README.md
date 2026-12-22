# Aurum Kitchen

A three-page restaurant site in black and gold: a charcoal-grill kitchen with a full menu and a table-reservation flow.

**Live demo:** https://sabernasser-stack.github.io/aurum-kitchen/

![Aurum Kitchen home page](docs/preview.png)

## What this is

A **self-built demo by Eng Saber**, made to show front-end and interface work. The restaurant is invented, the dishes are invented, the address is invented, and the reservation form does not send anything anywhere. It is not client work and it is not a real business.

## What it demonstrates

- **Three real pages** that share one stylesheet and one navigation: `index.html`, `menu.html`, `reserve.html`.
- **A menu with 22 dishes** rendered from data, filtered by course, filtered by tag, and searched by name or ingredient, with a live result count.
- **A reservation flow**: date (next 14 days), time slots, party size, contact fields, validation, and a booking summary that fills in as you choose.
- **Mobile navigation** as a slide-down drawer with a working close on link tap.
- **Responsive down to 390px**: single-column cards, stacked forms, a 44px tap target for every control.
- **All artwork in CSS** (radial-gradient dish plates, ember glow, grain), so the pages load with no image requests and no icon fonts.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Hero, three signature dishes, the room and the grill story, opening hours, footer |
| `menu.html` | 22 dishes with course filters, search by dish or ingredient, and a live result count |
| `reserve.html` | Reservation form with validation and a live summary panel, plus house rules |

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
menu.html           full menu, filters, search
reserve.html        reservation form and summary
css/styles.css      all styling, one file, custom properties for the palette
js/site.js          nav drawer, reveal-on-scroll, signature dish cards
js/menu.js          menu data, filtering, search, demo order pad
js/reserve.js       date slots, validation, live summary
docs/               screenshots used in this README
```

## Run it locally

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Notes

- Fonts come from Google Fonts (Cormorant Garamond, Inter). Everything else is hand-written HTML, CSS and vanilla JavaScript.
- Prices are in euro and are made up.
- The demo banner at the top of every page says the site is a sample. It is there on purpose.

---

Built by **Eng Saber** — front-end developer and UI designer.
[Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)

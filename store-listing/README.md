# CILMI Foundation: store images

All images use sample data (Axmed Cabdi and others), not real family members.

```
app-store/
  iphone-6.9/   1320×2868  ← required for iPhone
  iphone-6.5/   1284×2778
  ipad-13/      2064×2752  ← required (the app runs on iPad too)
google-play/
  phone/        1080×1920
  tablet-7in/   1200×1920
  tablet-10in/  1600×2560
  feature-graphic-1024x500.png
icons/
  app-store-icon-1024.png  (already in the iOS build)
  play-icon-512.png
```

Screenshot order (the same in every folder):

| # | Screen | Somali headline | English line |
|---|---|---|---|
| 01 | Home (Hoyga) | Qoyska oo dhan, hal meel | Your whole family in one place |
| 02 | Family tree (Geed) | Geedka qoyska, jiil jiil | Explore the family tree, generation by generation |
| 03 | Lineage (Abtirsiin) | Abtirsiintaada oo dhammaystiran | Your full lineage, back to Ahmed Cilmi |
| 04 | Give (Bixi) | Qaadhaanka ku bixi ZAAD ama e-Dahab | Pay your monthly contribution in seconds |
| 05 | Member card | Xubin kasta, kaadhkiisa | Every member's details, call or WhatsApp in one tap |
| 06 | Treasury (Sanduuqa) | Sanduuqa qoyska oo cad | A clear, shared view of the family treasury |

<!-- TODO(somali): review — the headlines above are new marketing copy and not in the glossary yet. -->

Listing text for App Store Connect: `APP_STORE_LISTING.md`.

## Making them again
The images are built from `design/html/*.html` (the sample numbers are filled in), rendered with Playwright at 3× and placed in a teal and gold phone frame by `tools/raw.mjs` (renders the screens) and `tools/compose.mjs` (headlines and frames; edit the `shots` list to change text). Both need `npm i playwright` and `npx playwright install chromium`.

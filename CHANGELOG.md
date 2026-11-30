# Zdrawer website changelog

A concept website: every shop, card, person and amount on it is fictional. The photos are generated images until real ones are supplied. Design notes for each version are in the Zdrawer project folder under `Visuals/Design Sessions/`.

## v13.1 (0.13.1), 30 Nov 2026
- Home polish pass (method: unslop by @heydamir, CC BY 4.0): flat hero background, still About cards, lighter How it works step titles, sentence-case "For shop owners", quiet "Future concept" label, white shop sign-up on Home (For businesses keeps lilac).
- Home hero: wider drawer column, tighter gap and optical-centre padding.
- Nav: "Concept" badge removed. Footer: only the WhatsApp icon shows until the other social handles exist.

## v13 (0.13.0), 30 Nov 2026
- Type: Inter Tight for headings and Source Sans 3 for body text (replaces Manrope).
- Copy pass across Home, For people and For businesses (decisions in `Visuals/Design Sessions/2026-11-30 Copy and Type 01/COPY PLAN.md`), including a site-wide de-AI pass and the Round 2 For people layout.
- For people: new hero art on its own background, value slideshow with four real photos, example profile card, "From number to saving." with the digital card and QR, and a "Get your Zdrawer." customer sign-up.
- For businesses: brand-free programme picker with live card, explanations and bigger controls.
- Lead capture: shop sign-up (Home, For businesses) and customer sign-up (For people) via `/api/lead` to a Google Sheet (setup in `docs/lead-capture/`). WhatsApp contact (placeholder number). "Join as a shop" link in the menu.

## v12 (0.12.0), 26 Nov 2026
- Removed the hero buttons on all three pages and the promise tags under What is Zdrawer?.
- Fixed: the About cards grew after moving between pages (a stylesheet order clash on the card width).
- For people: "All your rewards in one place" moved to just before the footer.

## v11 (0.11.0), 25 Nov 2026
- First push to GitHub (private repo `phiwe1210/zdrawer-website`).
- Adds this changelog. Package version set to 0.11.0.

## v10, 25 Nov 2026
- For people: Phiwe's full-resolution photos in the value row and the café band.

## v9, 25 Nov 2026
- For people: "Your number. Nothing else." on Phiwe's plum banner photo.
- New lilac "Your next visit counts." banner. Fixed the width of stacked banner photos.

## v8, 25 Nov 2026
- For people hero uses Phiwe's cards-and-hand art as a full-width background.

## v7, 25 Nov 2026
- For people: value row from Phiwe's mock-up (gold underline), the "Your local, rewarded." café band, and "Your number" restyled.

## v6, 25 Nov 2026
- For people hero gets live 3D shop cards (`ShopCard`). Home: What is Zdrawer? moves above How it works.

## v5, 25 Nov 2026
- For people value section is split into a photo row with circular cut-outs and a purple "All your rewards in one place" band.
- New `TiltCard`: cards tilt in 3D towards the cursor.

## v4, 25 Nov 2026
- The 3D drawer hero moves to Home, with a new What is Zdrawer? section. For people gets the Iridescent hero and a value section.

## v3, 25 Nov 2026
- New Home page. Nav becomes Home · For people · For businesses.
- For businesses gets a serve-a-customer scroll section, the For people sections are rebuilt, and the footer is tightened.

## v2, 25 Nov 2026
- Web Slice 01:
  - For people: a Three.js drawer hero and the scroll-driven How it works card story.
  - For businesses: a full-width photo hero and the four-programme setup preview.
  - Black nav bar.

## v1, 25 Nov 2026
- `/business` landing page in the approved purple, white and gold direction.

# Images

Every photo on the site is from **Unsplash**, used under the [Unsplash License](https://unsplash.com/license)
(free to use, no attribution required; we credit photographers here anyway). Real people and places only:
natural, candid shots; no posed stock smiles, no close-up portraits, no AI-looking renders, no famous people,
no visible company logos (they would read as clients).

Each slot is two files in `public/images/`: `<slot>-800.webp` and `<slot>-1600.webp`. If a slot has no files,
the site shows a plain ink placeholder there (components/ui/photo.tsx), never a fake image.

## Current photos

Photos appear only on the industry pages. Service and product pages use diagrams, transcripts and product screens instead.

| File (public/images/…) | Used in | Subject | Unsplash page | Photographer |
|---|---|---|---|---|
| `on-prem/server-room` | Not on any page now (kept for later use) | Data center corridor | https://unsplash.com/photos/a-long-hallway-with-glass-doors-leading-to-another-room-s0XabTAKvak | [Paul Hanaoka](https://unsplash.com/@plhnk) |
| `industries/call-centers` | Industry page hero | Agent with headset at a contact center desk | https://unsplash.com/photos/man-in-black-and-white-checkered-dress-shirt-using-computer-_XLJy3h77cw | [CDC](https://unsplash.com/@cdc) |
| `industries/banking` | Industry page hero | Customer at a street ATM | https://unsplash.com/photos/a-person-standing-in-front-of-a-atm-machine-fDoNi9IrBTM | [Julian](https://unsplash.com/@julian21) |
| `industries/insurance` | Industry page hero | Colleagues reviewing documents | https://unsplash.com/photos/two-colleagues-reviewing-documents-at-an-office-desk-zQXdDfmkevA | [Vitaly Gariev](https://unsplash.com/@silverkblack) |
| `industries/healthcare` | Industry page hero | Clinic reception with staff | https://unsplash.com/photos/woman-in-white-long-sleeve-shirt-holding-white-printer-paper-xM_1ZYHOc9E | [Cdn Pages](https://unsplash.com/@cdnpagesca) |
| `industries/agencies` | Industry page hero | Team working on laptops | https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg | [Annie Spratt](https://unsplash.com/@anniespratt) |
| `industries/debt-collection` | Industry page hero | Man on a desk phone in an open-plan office | https://unsplash.com/photos/man-using-ip-phone-inside-room-WEDDt-u3q3o | [Berkeley Communications](https://unsplash.com/@berkeleycommunications) |
| `industries/logistics` | Industry page hero | Workers walking through a warehouse aisle | https://unsplash.com/photos/workers-walking-through-warehouse-aisle-c_4eaGRDSVU | [Adrian Sulyok](https://unsplash.com/@sulyok_imaging) |
| `industries/education` | Industry page hero | Students walking through a campus archway | https://unsplash.com/photos/students-walking-through-a-university-campus-archway-MUiv880yORo | [Brelyn Bashrum](https://unsplash.com/@brelynkk) |
| `industries/travel-hospitality` | Industry page hero | Hotel lobby with a reception desk | https://unsplash.com/photos/hotel-reception-desk-with-modern-wooden-furniture-and-seating-kfnWOD1Tbp8 | [Neon Wang](https://unsplash.com/@neonwangphotography) |
| `industries/retail` | Industry page hero | Shopkeeper at a small store counter | https://unsplash.com/photos/man-in-white-dress-shirt-standing-in-front-of-counter-SEDw7QockoU | [Michael Krahn](https://unsplash.com/@michael_g_krahn) |
| `industries/telecom` | Industry page hero | Technician on a lift at a mobile mast | https://unsplash.com/photos/a-man-on-a-lift-working-on-a-cell-phone-tower-pjW5WezrdJk | [iStrfry, Marcus](https://unsplash.com/@istrfry) |

`hero-sphere.webp` is not a photo: it is a render of the site's own 3D sphere (scripts/capture-sphere.mjs).

## Replacing a photo

**With the API** (`UNSPLASH_ACCESS_KEY` in `.env.local`, free key from https://unsplash.com/developers):

1. `node scripts/fetch-images.mjs api-search "server room"` lists results with their image URL.
2. `node scripts/fetch-images.mjs download <images.unsplash.com URL> public/images/<slot>` writes both sizes.
3. Update the row above, then `npm run build`.

**By hand:**

1. Download the photo from its unsplash.com page.
2. Save it as `images-src/<slot>.jpg` (for example `images-src/industries/banking.jpg`). `images-src/` is git-ignored.
3. Run `node scripts/prepare-images.mjs --force` (it writes both sizes), update the row above, then `npm run build`.

unsplash.com blocks automated browsers, and the site must not work around that: use the API or download by hand.

# Images

Every photo on the site is from **Unsplash**, used under the [Unsplash License](https://unsplash.com/license)
(free to use, no attribution required; we credit photographers here anyway). Real people and places only:
natural, candid shots; no posed stock smiles, no close-up portraits, no AI-looking renders, no famous people,
no visible company logos (they would read as clients).

Each slot is two files in `public/images/`: `<slot>-800.webp` and `<slot>-1600.webp`. If a slot has no files,
the site shows a plain ink placeholder there (components/ui/photo.tsx), never a fake image.

## Current photos

| File (public/images/…) | Used in | Subject | Unsplash page | Photographer |
|---|---|---|---|---|
| `on-prem/server-room` | On-premises (full bleed) | Data center corridor | https://unsplash.com/photos/a-long-hallway-with-glass-doors-leading-to-another-room-s0XabTAKvak | [Paul Hanaoka](https://unsplash.com/@plhnk) |
| `services/agents` | Services index: Voice AI Agents | Contact center floor | https://unsplash.com/photos/people-doing-office-works-QBpZGqEMsKg | [Alex Kotliarskyi](https://unsplash.com/@frantic) |
| `services/on-premises` | Services index: On-Premises | Server rack, green status lights | https://unsplash.com/photos/server-rack-with-blinking-green-lights-VHmBX7FnXw0 | [Domaintechnik](https://unsplash.com/@fslfsl) |
| `services/speech` | Services index: Speech & AI Engineering | Studio microphone | https://unsplash.com/photos/black-and-silver-microphone-on-black-table-tNbk1kTlSY8 | [Jacob Hodgson](https://unsplash.com/@hodgsons) |
| `services/real-time` | Services index: Real-Time Engineering | Fiber optic light streaks | https://unsplash.com/photos/white-and-black-digital-wallpaper-Kj2SaNHG-hg | [Christopher Burns](https://unsplash.com/@christopher__burns) |
| `services/telephony` | Services index: Telephony & Integration | Old telephone switchboard | https://unsplash.com/photos/old-telephone-switchboard-with-many-wires-RtciG_1RdhU | [Dave Meckler](https://unsplash.com/@phosphorvs) |
| `services/integrations` | Services index: Voice Platform Integrations; use-case cards | Developer at a screen in a dark room | https://unsplash.com/photos/person-using-laptop-computers-9SoCnyQmkzI | [Jefferson Santos](https://unsplash.com/@jefflssantos) |
| `services/advisory` | Services index: Advisory & Audits; use-case cards | Two people planning at a whiteboard | https://unsplash.com/photos/man-wearing-gray-polo-shirt-beside-dry-erase-board-3V8xo5Gbusk | [Kaleidico](https://unsplash.com/@kaleidico) |
| `services/operate` | Services index: Operate & Scale; use-case cards | Engineer at a multi-monitor desk | https://unsplash.com/photos/woman-sitting-on-black-office-rolling-chair-in-front-of-computer-monitor-yhCHx8Mc-Kc | [ThisisEngineering](https://unsplash.com/@thisisengineering) |
| `services/migration` | Services index: Migration | Server room aisle | https://unsplash.com/photos/server-room-aisle-with-metal-equipment-racks-lVZjvw-u9V8 | [İsmail Enes Ayhan](https://unsplash.com/@ismailenesayhan) |
| `industries/call-centers` | Industries | Agent with headset at a contact center desk | https://unsplash.com/photos/man-in-black-and-white-checkered-dress-shirt-using-computer-_XLJy3h77cw | [CDC](https://unsplash.com/@cdc) |
| `industries/banking` | Industries | Customer at a street ATM | https://unsplash.com/photos/a-person-standing-in-front-of-a-atm-machine-fDoNi9IrBTM | [Julian](https://unsplash.com/@julian21) |
| `industries/insurance` | Industries | Colleagues reviewing documents | https://unsplash.com/photos/two-colleagues-reviewing-documents-at-an-office-desk-zQXdDfmkevA | [Vitaly Gariev](https://unsplash.com/@silverkblack) |
| `industries/healthcare` | Industries | Clinic reception with staff | https://unsplash.com/photos/woman-in-white-long-sleeve-shirt-holding-white-printer-paper-xM_1ZYHOc9E | [Cdn Pages](https://unsplash.com/@cdnpagesca) |
| `industries/agencies` | Industries | Team working on laptops | https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg | [Annie Spratt](https://unsplash.com/@anniespratt) |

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

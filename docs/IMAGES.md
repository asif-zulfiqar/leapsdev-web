# Images

Every photo on the site is from **Unsplash**, used under the [Unsplash License](https://unsplash.com/license)
(free to use, no attribution required; we credit photographers here anyway). Real people and places only:
natural, candid shots; no posed stock smiles, no close-up portraits, no AI-looking renders, no famous people.

Files are WebP renditions at 800 and 1600 px wide: `public/images/<section>/<name>-800.webp` and `-1600.webp`.
Download a picked photo with:

```
node scripts/fetch-images.mjs download "<images.unsplash.com/photo-… URL>" public/images/<section>/<name>
```

Until a file exists, the site renders a plain ink placeholder in its slot (components/ui/photo.tsx), never a fake image.

## Status

| File (public/images/…) | Used in | Subject | Unsplash URL | Photographer |
|---|---|---|---|---|
| `on-prem/server-room` | On-premises (full bleed) | Server room / data center racks | _pending_ | |
| `services/agents` | Services index: Voice AI Agents | Contact center agent with headset | _pending_ | |
| `services/on-premises` | Services index: On-Premises | Server racks with cabling | _pending_ | |
| `services/speech` | Services index: Speech & AI Engineering | Studio microphone | _pending_ | |
| `services/real-time` | Services index: Real-Time Engineering | Fiber optic cables / network switch | _pending_ | |
| `services/telephony` | Services index: Telephony & Integration | Office desk phone / headset | _pending_ | |
| `services/migration` | Services index: Migration | Engineer in a data center aisle | _pending_ | |
| `industries/call-centers` | Industries | Call center team at work | _pending_ | |
| `industries/banking` | Industries | Bank branch interior | _pending_ | |
| `industries/insurance` | Industries | Office team reviewing documents | _pending_ | |
| `industries/healthcare` | Industries | Hospital corridor with staff | _pending_ | |
| `industries/agencies` | Industries | Agency team around a table | _pending_ | |

`hero-sphere.webp` is not a photo: it is a render of the site's own 3D sphere (scripts/capture-sphere.mjs).

## Why "pending"

unsplash.com blocks automated browsers (the search page returns "Access Denied" to headless Chrome), and the
site must not work around that. Two legitimate ways to fill the table:

1. **Official Unsplash API**: add `UNSPLASH_ACCESS_KEY` to `.env.local` (free developer key from
   https://unsplash.com/developers); the fetch script can then search through the API.
2. **By hand**: pick photos on unsplash.com and send the photo page URLs; each one is downloaded with the
   command above and recorded in this table.

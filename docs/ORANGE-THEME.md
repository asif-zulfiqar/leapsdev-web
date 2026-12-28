# LeapsDev: switch the accent from cobalt to signal orange

Open `docs/design-refs/leapsdev-orange-concept.png` first. The base stays black and white luxury. Only the accent changes, to the same orange family Opsode uses, so the two brands read as one company.

## Tokens

| Token | Old | New | Use |
|---|---|---|---|
| accent (fill) | cobalt #2F5BFF | signal #FF5A1F | Primary buttons, active states, LEDs, chart highlights |
| accent hover | — | deep signal #E8410A | Hover and pressed fills |
| accent text on light | — | ember #C93605 | The rare orange words on paper/linen (4.5:1) |
| focus ring | #9DB2FF | #FFA27A | Focus-visible rings |

- **Text on orange is always ink #0A0A0A (5.7:1), never white.** White on #FF5A1F is 3.1:1 and fails.
- The "fill, never border" rule stays: orange is a fill, not an outline.

## Primary button gradient (replaces the cobalt one)

- Background: `linear-gradient(180deg, #FF7A45 0%, #FF5A1F 45%, #E8410A 100%)`, background-size 100% 200%, ink text.
- Top highlight: `inset 0 1px 0 rgba(255,255,255,.35)`.
- Glow: `0 10px 26px -10px rgba(255,90,31,.75)`.
- Hover:
  - the gradient shifts to show the deeper part
  - glow `0 14px 32px -10px rgba(255,90,31,.9)`
  - translateY(-1px)
  - the sheen sweep stays
- Active: scale .98.
- Run axe on every state.

## Images: drop-in replacements

| New file | Replaces |
|---|---|
| `public/images/atmos/hero-field-dark.webp` (orange light streaks) | Same name |
| `public/images/atmos/aura-signal.webp` | `aura-cobalt.webp`. Update every reference, then delete the old file. |
| `public/images/atmos/aura-dawn.webp`, `aura-ink.webp`, `aura-paper.webp` | Same names (now warm) |
| `public/images/product/opsode-*.webp` and `opsode-*-shot.webp` | Same names. The Opsode product screens now use Opsode's real orange/espresso theme. |

The LeapsDev logo will be supplied separately in orange. Leave the current logo until then.

## Footer wordmark

The gradient becomes signal: top #FF7A45 → 35% #FF5A1F → 70% #C93605 → transparent into ink. The glow behind it is orange at about 30%.

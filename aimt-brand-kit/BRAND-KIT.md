# AI Marketing Team brand kit v3

The house style of **aimarketing.team**, taken from the live redesign of 19 December 2026 ("Atelier, engineered"). Gold on near-black, a light editorial serif for headlines, a clean sans for everything you read or press.

- **See it:** open `brand-kit.html`. Click a swatch to copy its hex.
- **Use it:** load `fonts.css`, then `tokens.css`. Bots can read `tokens.json`.
- **If two sources disagree:** the live `assets/brand.css` wins, except for the text sizes this kit raises on purpose (section 2).
- **Token names:** the live name with an `--aimt-` prefix. Live `--au` is `--aimt-au` here.

---

## 1. Colour

Dark ground, always. Gold is for emphasis, not for filling space.

| Token | Hex | RGB | Role | Contrast on `#070605` |
|---|---|---|---|---|
| `bk` | `#070605` | 7, 6, 5 | Page ground, theme colour, ground for the mark | ground |
| `bk1` | `#0B0A08` | 11, 10, 8 | Strips, compare blocks, form fields | ground |
| `bk2` | `#110F0C` | 17, 15, 12 | Cards, focused fields | ground |
| `bk3` | `#17140F` | 23, 20, 15 | Featured card, buy card, popovers | ground |
| `bk4` | `#201B14` | 32, 27, 20 | Highest surface; text on light email | ground |
| `au` | `#D9B56B` | 217, 181, 107 | **Primary gold.** Kickers, icons, focus ring, solid button fill | 10.39:1 AAA |
| `au2` | `#F3E2B0` | 243, 226, 176 | **Accent.** Italic phrases, links, ghost labels | 15.73:1 AAA |
| `au3` | `#8F6B2E` | 143, 107, 46 | Rings and hairlines. Never text on dark | 4.16:1, not for text |
| `au4` | `#B8924A` | 184, 146, 74 | Gradient start, chart fills | 6.99:1 AA |
| `ink` | `#F6EEDB` | 246, 238, 219 | Headings, field text, wordmark | 17.52:1 AAA |
| `tx` | `#E4D9C0` | 228, 217, 192 | Body copy | 14.45:1 AAA |
| `mu` | `#B9AC8E` | 185, 172, 142 | Leads, card copy, captions | 9.02:1 AAA |
| `mu2` | `#8C8170` | 140, 129, 112 | Legal, meta, placeholders | 5.29:1 AA |
| `ok` | `#7BC49A` | 123, 196, 154 | Success and "included" dots only | 9.84:1 AAA |
| `err` | `#E58A7A` | 229, 138, 122 | Form errors only | 7.95:1 AAA |
| `on-gold` | `#120E06` | 18, 14, 6 | Label on a gold button | 9.87:1 on `#D9B56B` |

**Lines:** `line` `rgba(243,226,176,.10)` for default borders, `line2` at `.16` for hover, fields and menus, `hair` `rgba(217,181,107,.32)` for ghost buttons and icon tiles. Always 1px.

**Gradients (web only):**

| Token | Use | Solid fallback |
|---|---|---|
| `foil` | One headline phrase per page | `#F3E2B0` |
| `btn` | Primary button, first step marker | `#D9B56B` |
| `glass` | Card sheen, over `bk2` | `#110F0C` |
| `hero-glow` | Behind a hero, over `bk` | `#070605` |
| `buy-bg` | The main price card | `#17140F` |

**Rules**

- Never put gold type, gold buttons with white labels, or the gold mark on white. Gold on white is 1.95:1.
- Never use `mu2` on `bk4` (4.47:1). Use `mu`.
- Never use `ok` or `err` as decoration.
- Add no colours outside this table.

---

## 2. Typography

| Family | Weights | Use |
|---|---|---|
| **Cormorant Garamond** | 300 display, h1, h2, prices, quotes · 400 FAQ questions · 500 h3 | Headlines. One italic phrase per headline, in `au2`. Never bold |
| **Inter** (variable) | 400 reading · 500 nav, eyebrow · 600 buttons, labels, kickers, tags | Everything functional. Features `cv11`, `ss01`, `ss03` on |
| **Cinzel** | 500 | The wordmark and the guarantee seal. Nothing else |
| System `ui-monospace` | 400 | Code only |

### Scale

| Style | Size | Weight and line height | Tracking |
|---|---|---|---|
| Display (hero) | `clamp(3rem, 1.7rem + 4.6vw, 6.1rem)`, 48 to 98px | 300 / .96 | -.025em |
| H1 | `clamp(2.7rem, 1.7rem + 4.4vw, 5.6rem)`, 43 to 90px | 300 / 1.02 | -.015em |
| H2 | `clamp(2.2rem, 1.5rem + 2.9vw, 4.1rem)`, 35 to 66px | 300 / 1.02 | -.015em |
| H3 | `clamp(1.45rem, 1.2rem + .8vw, 1.9rem)`, 23 to 30px | 500 / 1.15 | -.005em |
| H4 | 15px Inter | 600 / 1.3 | 0 |
| Lead | `clamp(1.08rem, 1rem + .35vw, 1.3rem)`, 17 to 21px | 400 / 1.6, max 640px wide | 0 |
| **Body** | **17px** | 400 / 1.65 | 0 |
| Small, UI | 15px | 400 to 600 / 1.5 | 0 |
| Caption, legal, hint | **14px, the floor** | 400 / 1.5 | 0 |
| Kicker | 14px caps, 28px gold rule before it | 600 | .22em |
| Eyebrow | 15px, badge 14px caps | 500, badge 600 | badge .06em |
| Tag | 14px caps | 600 | .06em |
| Button | 15.2px · large 16px · small 15px | 600 | .01em |
| Wordmark | 16.3px caps, 14.4px at 480px and below | 500 Cinzel | .14em |
| Price | `clamp(3.4rem, 2.6rem + 3vw, 5.4rem)`, plan cards 41.6px | 300 / 1 | -.03em |

Use lining numerals on headings, prices and FAQ questions.

### The 14px floor

**No text below 14px, anywhere.** Body is 17px. The live CSS still has smaller sizes; the kit raises them:

| Element | Live | Kit |
|---|---|---|
| Kicker, facts label, table head | .78rem (12.5px) | .875rem (14px) |
| Tag, seat label, eyebrow badge | .72rem (11.5px) | .875rem |
| Eyebrow | .82rem (13.1px) | .9375rem (15px) |
| Price "US$" / "USD" | .78rem / .72rem | .9375rem / .875rem |
| Menu title / description | .92rem / .8rem | .9375rem / .875rem |
| Orbit label, desktop / mobile | .8rem / .68rem | .875rem |
| Orbit chip / its tag | .78rem / .64rem | .875rem |
| Guarantee seal | .68rem (10.9px) | .875rem |
| Small button / nav | .86rem / .9rem | .9375rem |
| Field label | .86rem | .9375rem |
| Hint / error / fine print / footer legal | .82 to .85rem | .875rem |

Three non-type values also changed: tag height 26 to 30px (to hold the larger text), small button height 40 to 44px (touch target), and placeholder colour `#6F6657` to `#8C8170` (the live one is 3.50:1 on a field, below AA).

---

## 3. Layout, shape, depth

- **Space:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px (`s1` to `s10`). Sections `clamp(72px, 6vw + 44px, 168px)`. Card padding `clamp(24px, 2.6vw, 36px)`.
- **Grid:** 1240px content, gutter 20 to 48px, card gap 16px. Long text stays under 640px wide.
- **Breakpoints:** 1080 nav becomes a drawer · 980 grids drop to two columns or one · 820 compare, steps and mobile buy bar · 640 one column.
- **Radii:** 8 small bits · 14 fields and menu rows · 22 cards and menus · 32 large blocks · pill for buttons, tags, nav items.
- **Shadows:** `sh1` cards · `sh2` menus and buy card · `sh-gold` primary button only.

---

## 4. Components

Class names match the live CSS. Copy the `aimt-components` style block from `brand-kit.html`.

| Component | Rules |
|---|---|
| **Primary button** `.btn.btn-gold` | `btn` gradient, `#120E06` label, pill, 52px high (60 large, 44 small). One per view. Hover: rises 1px, one sheen |
| **Ghost button** `.btn.btn-ghost` | Faint fill, 1px `hair` ring, `au2` label. The second choice beside a primary |
| **Text link** `.link-arrow` | Inter 600, 15px, `au2`. The arrow moves 3px on hover |
| **Card** `.card` | `glass` over `bk2`, 1px `line`, 22px radius, `sh1`. `.lift` rises 4px. `.glow` adds a foil border: one per group. `.feat` for the flagship |
| **Tag** `.tag` | 30px pill. `.ok` adds a green dot, `.off` is quiet |
| **Eyebrow** `.eyebrow` | Pill above a hero headline, with a solid gold badge: **Done for you** Social media |
| **Kicker** `.kicker` | Small gold caps with a 28px rule. Two to four words |
| **Divider** | 1px `line`. Between sections, `rule`, which fades at both ends |
| **Icon tile** `.icon` | 44px, 12px radius, 22px line icon, 1.5 stroke, round caps |
| **Header** | 76px, clear at the top. On scroll: `rgba(7,6,5,.72)`, 18px blur, 1px line. Ghost "Book a call" and gold "Apply" on the right |
| **Form field** `.field` | 52px, 14px radius, `bk1`, 16px text, label above. Focus: `au` border and a 4px soft ring. Error: `err` border plus a message that says how to fix it |
| **FAQ** | `details` and `summary`, serif question, plus sign turns 45° when open |
| **Price lockup** `.price` | US$ · amount · USD. The amount is Cormorant 300. Keep both currency marks |
| **Honest note** `.note` | Large serif line and one plain sentence, 32px radius, faint mark in the corner |
| **Steps** `.steps` | Real sequences only. Italic numerals I, II, III; the first marker is gold |
| **Orbit** | The seven seats around the dial. On DFY Social, SEO & AEO and Analyst are dimmed |

**Motion.** `cubic-bezier(.2,.7,.1,1)`. Reveals .7s with a 22px rise, 80ms apart. Buttons .25s, card lift .4s, orbit ring 40s a turn. Under `prefers-reduced-motion` everything stops and all content stays visible.

**Focus.** 2px `au` outline, 3px offset. Never remove it.

**Mark.** Outer ring `#D9B56B`, inner ring `#8F6B2E`, hands `#F3E2B0`, on `#070605`. On a light platform, use the mark inside its own dark tile (`mark-512.png`). Clear space is a quarter of its width; minimum 24px. Don't recolour, stretch or add effects.

---

## 5. Voice

**Calm, plain, honest.** Write like someone who does this for a living, explaining it to a busy owner. Short sentences. Australian spelling (organise, colour, enrol).

**Position.** A done-for-you AI marketing team for coaches, consultants, course creators and small business owners. Seven AI team members: Strategist, Copywriter, Video copywriter, Publisher, SEO & AEO, Conversations & DMs, Analyst. We build it around the business and hand it over ready to run.

**Lines from the live site**

- The marketing department you never had to hire.
- You don't build it. You just use it.
- We build it. We hand it over. You use it.
- Seven seats. One brief.
- Marketing is a job. You already have one.
- This isn't a button that runs your business while you're away.
- You stay the owner of the business and the decisions.
- We don't promise marketing results — no one honestly can.

### Offers, exactly as published

| Offer | Price | What it is | Terms (quote word for word) |
|---|---|---|---|
| **AI Marketing Team Challenge** | US$47 (USD) | Five live days on Zoom, one 60-minute session a day. Workbook, replays, the AI team prompt pack and a private community | 30-day money-back guarantee, no questions asked. |
| **DFY Social Media AI Marketing Team** | No public price: contact Amal | Five seats, up to 3 social channels. 45-minute onboarding call, handover within 7 business days after it, a 30-minute walkthrough recording, one round of revisions within 14 days | If it isn't set up as described, we rework it until it is, or refund. |
| **DFY Complete AI Marketing Team** | No public price: contact Amal | All seven seats. 60-minute strategy call, handover within 14 business days after it, a 60-minute live walkthrough with recordings, 30 days of email support, two rounds of revisions within 30 days | If it isn't set up as described, we rework it until it is, or refund. |

The Challenge has no published start date. Say: "Next round dates are emailed after you join." Check the live pages before quoting any price.

**Button labels in use:** Apply · Book a call · Join the challenge · Get the social team · Get the complete team · See what's included · Compare the options.

| Do | Don't |
|---|---|
| Say what happens, in order: "We build it. We hand it over." | "Unlock explosive growth with our revolutionary AI!" |
| Say who it isn't for: "Anyone looking for a guaranteed result" | Promise results, revenue or time saved |
| Give the Challenge price with its currency: US$47 (USD); for the DFY teams say “contact Amal” | Invent discounts, deadlines, spots left or start dates |
| Keep the client in charge: "You brief it, review it and use it" | Describe a push-button business that runs without them |
| Leave proof out unless a person supplies real, approved proof | Invent testimonials, client names, logos or numbers |
| Use sentence case and full stops | Exclamation marks, capitals for whole sentences, emoji in email |

---

## 6. Email

- **Shell:** 600px table, centred, fluid on phones. Set the ground with both `bgcolor` and inline `background-color`.
- **Fonts:** headline `Georgia, 'Times New Roman', Times, serif`. Body `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`. No web fonts.
- **Sizes:** h1 34px (30 on phones) · h2 26 · **body 17px, never below 16** · small 15 · legal and unsubscribe 14 minimum.
- **Colour:** solid values only. No gradients, no foil.
- **One button per email,** gold with a dark label. One idea per message. Include a plain-text part and a way to unsubscribe.
- **Mark:** `https://aimarketing.team/apple-touch-icon.png` at 48 × 48, `alt="AI Marketing Team"`.

| | Outer | Shell | Header | Heading | Body | Muted | Link |
|---|---|---|---|---|---|---|---|
| **Dark** (default) | `#070605` | `#110F0C` | `#070605` | `#F6EEDB` | `#E4D9C0` | `#B9AC8E` | `#F3E2B0` |
| **Light** | `#F6EEDB` | `#FFFFFF` | `#070605` | `#070605` | `#201B14` | `#201B14` | `#8F6B2E`, underlined |

The light version is an addition by this kit, built only from brand colours. Keep its header dark so the gold mark stays on its own ground.

**Bulletproof button.** Outlook on Windows ignores padding and rounded corners on links, so it gets a VML shape. Every other client gets the link.

```html
<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word"
  href="https://aimarketing.team/book/" style="height:52px;v-text-anchor:middle;width:240px;"
  arcsize="50%" strokecolor="#D9B56B" fillcolor="#D9B56B">
  <w:anchorlock/>
  <center style="color:#120E06;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">Book a call</center>
</v:roundrect>
<![endif]-->
<!--[if !mso]><!-- -->
<a href="https://aimarketing.team/book/" style="background-color:#D9B56B;border-radius:26px;color:#120E06;
  display:inline-block;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;
  font-size:16px;font-weight:bold;line-height:52px;text-align:center;text-decoration:none;width:240px;
  -webkit-text-size-adjust:none;">Book a call</a>
<!--<![endif]-->
```

---

## 7. Social

| Canvas | Size | Keep text inside | Smallest type |
|---|---|---|---|
| LinkedIn feed | 1200 × 1200 | 96px margins | 44px |
| LinkedIn carousel page | 1080 × 1350 | 96px margins | 40px |
| Instagram feed, carousel | 1080 × 1350 | 96px margins | 40px |
| Instagram story, reel cover | 1080 × 1920 | 269px top, 672px bottom, 65px sides | 40px |
| Facebook link, `og:image` | 1200 × 630 | 72px margins, message centred | 44px |

Story margins follow the Meta Ads Guide figures recorded in kit v2 (checked November 2026). The other margins are house rules.

**Type on a 1080 canvas:** headline Cormorant 300 at 96 to 120px · body Inter 400 at 44px · labels Inter 600 at 40px. A phone shows the canvas about 390px wide, so 40px reads as 14px. Scale up by 1.11 for a 1200 canvas.

**Style:** `#070605` ground with a soft glow at most, solid gold type, no foil. Wordmark top left. Headline 12 words or fewer, whole canvas 40 or fewer.

---

## 8. What changed from v2

The v2 kit (November 2026) no longer matches the site. Don't use these:

| | v2, stale | v3 |
|---|---|---|
| Body text | `#D8CCB2`, Cormorant | `#E4D9C0`, Inter 17px |
| Muted / ink | `#C6B892` / `#E6DCC4` | `#B9AC8E` / `#F6EEDB` |
| Error | `#E07070` | `#E58A7A` |
| Surface | `#0F0D0A` | `#110F0C` |
| Buttons, labels, nav | Cinzel capitals | Inter 600 or 500 |
| Corners | Square | 14, 22, 32px and pill |

**Known gap on the live site:** `/book/` does not load `brand.css`. It still carries its own v2-era styles (Cinzel buttons, square corners, the stale colours above, text down to 8.6px). Don't sample from it.

---

## 9. Files

| File | What it is |
|---|---|
| `BRAND-KIT.md` | This guide |
| `brand-kit.html` | Visual showcase. Works offline |
| `tokens.css` | Every value as a custom property, with the live value beside each change |
| `tokens.json` | The same values, structured for bots and tools |
| `fonts.css`, `fonts/` | Local Cormorant Garamond, Cinzel and Inter |
| `mark.svg`, `favicon.svg`, `mark-512.png` | The mark on its dark tile |
| `avatar-1080.png` | Profile picture, safe for round crops |
| `qa.mjs`, `qa-results.json` | The checks and their latest results |
| `preview-desktop.png`, `preview-components.png`, `preview-mobile.png`, `preview-email-light.png` | Screenshots, rebuilt by `node qa.mjs` |
| `BUILD-STATUS.md` | Build log |

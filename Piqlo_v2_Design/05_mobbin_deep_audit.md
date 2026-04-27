# Piqlo v2 — Mobbin Deep Audit (Top 5)

Reference apps walked screen-by-screen, element-by-element on Mobbin Premium. April 2026.

The four anchors from `00_README.md` are confirmed (SSENSE, Burberry, Farfetch, Grailed). HBX is added as the fifth — premium streetwear/contemporary with the strongest loyalty + size-finder patterns. Each section below documents what is unique to that app, observed live on Mobbin, with notes on how it gets translated into Piqlo's system.

Read order is fastest-to-slowest deviation from Piqlo's monochrome editorial baseline:
1. SSENSE — anchor, baseline, gold standard.
2. Burberry — heritage warmth, accordion PDP, native-iOS form patterns.
3. Farfetch — softer, sentence-case, light type, peach promo accent.
4. Grailed — marketplace density, sale price stack, blackletter editorial moments.
5. HBX — loyalty (HBX Pro), free-ship progress bar, body-type size finder.

---

## 1. SSENSE iOS — exhaustive

### Mobbin section inventory

Screens taxonomy (Mobbin standard categories with SSENSE coverage):
- New User Experience: Splash, Signup, Login, Forgot Password, Settings & Preferences
- Account Setup
- Communication: Acknowledgement & Success, Empty State, Permission, Suggestions & Similar Items
- Commerce & Finance: Cart & Bag, Checkout, Order Confirmation, Order Detail, Order History, Payment Method, Pricing, Promotions & Rewards, Shop & Storefront
- Content: Browse & Discover, Home, Other Content, Product Detail
- Actions: Add & Create, Cancel, Edit, Filter & Sort, Search, Select
- User Collections: Bookmarks & Collections
- Utility: Date & Time, Location & Address, Timeline & History, Widgets

UI Elements coverage:
- Control: Button, Floating Action Button, Radio Button, Search Bar, Segmented Control, Tab, Text Field
- View: Banner, Card, Carousel, Tab Bar, Table, Toolbar, Top Navigation Bar
- Overlay: Bottom Sheet, Full-Screen Overlay, Toast
- Imagery: Logo, Photo

Flows index (28 flows on Mobbin):
- Onboarding > Creating an account
- Home > View products > Product detail
- Searching SSENSE
- Shopping bag > Placing an order > Adding shipping address > Adding payment details > Moving to wishlist
- Shop > Filtering products > Saving a filter > Deleting a filter > Sorting products > Filtering products (sale)
- Profile > Wishlist > Moving to shopping bag > Order history > Order detail > Changing shop preference > Changing country/region > Logging out
- Logging in > Resetting password
- Widgets

### Color (re-verified)
- Canvas pure white `#FFFFFF`, ink near-black `#0A0A0A` (avoids harsh `#000`).
- Filter pill light gray `#F2F2F2` fill, no border.
- No accent. No semantic blue. Sale red and validation green only when needed.
- All photography on white seamless, full-bleed, framed full-body or three-quarter.

### Typography
- Single grotesque sans for all UI (SF Pro on iOS, Helvetica feel).
- Hierarchy through size + casing, not weight. Most text 400 regular.
- Display tracking negative (-0.5 to -1.5) for tight Italian-luxury feel.
- Eyebrow caps tracking +1.0 to +1.5pt, weight 500.
- Product titles sentence case at ~13–14px regular.
- Designer names ALL CAPS at ~11–13px medium.

### Buttons (every variant)
- Primary CTA: full-width, ~48pt height, radius 0, solid `#0A0A0A` bg, white label, ALL CAPS ~12px, tracking +0.5pt.
- Secondary "naked text" link: same caps and size, no bg, no border, used for "MOVE TO WISHLIST", "REMOVE", "SAVE FILTER", "CONTACT CUSTOMER CARE".
- 50/50 split sticky bottom: SORT BY | FILTERS — both solid black, no hairline between.
- No outline buttons. No ghost variants. Hierarchy is solid vs naked.

### Headers and chrome
- Top nav is text only: `BACK` left, `BAG (n)` right. No icons. ~11px ALL CAPS tracked.
- Bottom tab bar text only: HOME / WISHLIST / SHOP / PROFILE. Active tab indicator is a small dot or short underline. Hairline top divider.
- Editorial overlays use white text on photo with subtle photo darken (~18% black overlay).

### PDP anatomy (anchor for Piqlo)
1. Top: `BACK` (left, caps), `BAG (n)` (right, caps).
2. Hero image, full width, aspect ~3:4, white seamless.
3. Thumbnail rail directly under hero — 5–6 thumbs visible, ~48pt squares, tight gutter ~4pt, active thumb has a 1pt black border.
4. Designer ALL CAPS small (~11px tracked).
5. Product title sentence case (~14px).
6. Price as `$2,695 USD` — currency suffix, no symbol prefix.
7. Subtle promo strip: `Get 25% off select full-price styles with code SHOP25 for a limited time. Details` — eyebrow caps `Get 25% off select full-price styles…` is sentence case here (notable exception).
8. Sticky bottom CTA: `ADD TO BAG` solid black + `ADD TO WISHLIST` naked text right.

### PLP anatomy
- Top segmented `WOMENSWEAR | MENSWEAR | EVERYTHING ELSE` text-only (active = underline).
- Applied filter pill `SIMONE ROCHA ✕`, light gray, no border.
- `SAVE FILTER` link top right.
- `SALE ONLY` checkbox row.
- 3-column grid, ~2–4pt gutter, image full-bleed (no padding inside card), designer caps + price stack.
- Sticky bottom: `SORT BY | FILTERS` solid black, 50/50 split.

### Bag anatomy
- Top: `BACK` / `BAG (n)`.
- Title `SHOPPING BAG` ALL CAPS.
- Item card: 80pt thumb left + meta block right (designer caps + title sentence + price right-aligned).
- Row actions: `MOVE TO WISHLIST | REMOVE` naked caps text.
- Promo strip: `Ends soon: 25% off select full-price styles with code SHOP25 until April 28, 2025, 9AM EDT. Details` sentence case body, no styling.
- Subtotal / Shipping / Order Total stack, right-aligned values.
- Sticky bottom: `$45.00 USD | GO TO CHECKOUT` — total left, CTA right, both inside the same black bar.

### Order Confirmation
- ALL CAPS short statement: `THANK YOU FOR SHOPPING. YOUR ORDER IS BEING PROCESSED AND WILL SHIP SHORTLY.`
- Total prominent. Visa + last 4. Order number. Delivery type. Shipping address stacked.
- `CONTACT CUSTOMER CARE` link.

### Settings + Account
- Section header ALL CAPS small (`SETTINGS`).
- Row pattern: label left, optional value right, chevron right (e.g. `Shop Preference — Womenswear >`).
- Sections separated by extra whitespace (no dividers).
- App version small text at bottom.

### Auth screens
- Top: `CLOSE` (text, caps).
- Segmented `LOGIN | REGISTER`, text only with black underline on active.
- Field eyebrow caps label (`EMAIL`, `PASSWORD`).
- Input: bottom hairline only, no rounded box.
- Inline radio for department selection.
- Legal small at bottom.

### Onboarding
- Pagination top-left `01/03` small caps.
- Title ALL CAPS bold large (~28–32px).
- Body sentence case regular below.
- Sticky black CTA bottom.

### Editorial/highlight screens
- `01/06` pagination eyebrow top-left.
- Bold title.
- Body sentence case directly under, no separator.
- Brand list as plain text vertical stack, ALL CAPS, line-height ~1.0 (tight).

### Search
- Searchbar top with magnifier and `BAG (n)`.
- `NEW FROM`, `RECOMMENDED FROM…` indexed eyebrow sections.
- Brand list ALL CAPS vertical stack as primary content.

### Widgets
- iOS home-screen widget supported (covered as a flow on Mobbin).

### What Piqlo borrows wholesale
- Monochrome palette + sharp corners + ALL-CAPS chrome + sentence-case product titles.
- Text-only top nav and bottom tab bar.
- Naked-text secondary actions.
- 3-col PLP grid with ultra-tight gutter.
- Sticky bottom 50/50 black bars for SORT / FILTER.
- Bag layout (80pt thumb + meta + right-aligned price).

### What Piqlo softens vs SSENSE
- 2-col PLP grid is the default (3-col reserved for a "dense" toggle), because Indian luxury menswear users want larger thumbs.
- INR currency with ` ₹` prefix (no suffix). SSENSE uses suffix; Piqlo uses prefix per Indian convention.

---

## 2. Burberry iOS — exhaustive

### Mobbin section inventory

Burberry on Mobbin only has Screens and UI Elements (no Flows tab). Saved flows happen inside Mobbin's screen feeds.

### Color
- Canvas white. Ink black. TB monogram in black.
- Validation success green `#1A8A4F` check icon.
- Disabled state light gray `#E5E5E5` bg.
- Notification badge red dot on logo.
- Subscribe toggle uses iOS-native green (`#34C759`).

### Typography
- Custom Burberry Sans — feels like Helvetica with slightly more refined kerning.
- Mix of ALL CAPS (navigation, eyebrows, button labels, section titles) and sentence case (product titles, body).
- Indexed editorial eyebrows `01 / TRENDING THIS WEEK`, `02 / YOUR LATEST ARRIVALS` — `01` is sentence-style numeral, slash, eyebrow caps title.
- Product titles sentence case (`Thomas Bear Motif Cotton T-shirt`).

### Buttons (every variant)
- Primary solid black, white label, ALL CAPS, sharp corners, full-width.
- Secondary outline 1pt black border, black label, white bg, ALL CAPS.
- 50/50 split common: `REGISTER` (outline) + `SIGN IN` (solid).
- Disabled: light gray bg, gray label, no border.
- Naked text underlined link: black, used for `Forgotten your password?` and policy links.
- `CONTINUE` solid black uses an inline thin spinner during submit (instead of swapping the whole button) — small but premium detail.

### Iconography
- Chevron back (←) icon in top-left, NOT text. Differs from SSENSE.
- Bag icon top-right with optional counter overlay.
- Info `i` circle icon top-right of forms.
- `X` close icon for sheets and modals.
- Filled-circle color swatch.

### Forms
- Eyebrow caps label above field (`EMAIL`, `PASSWORD`, `FIRST NAME`).
- Field with hairline bottom only, no padded box.
- Real-time validation: green check icon appears inline at right when a rule passes.
- Password rules listed below the field with green checks per satisfied rule (`Must include letters and numbers`, `Must include a special character`, `Must be at least 8 characters`).
- `Show` text inline-right inside password field to toggle visibility.
- Title segmented chip group: `Mr / Mrs / Ms / Miss` — chip-style, active = solid black bg + white label, others = outline.

### Welcome
- Full-bleed editorial photo bottom 60–70%.
- White overlay text.
- `THE WORLD OF BURBERRY` ALL CAPS title.
- Body sentence case.
- 50/50 split CTAs (Register outline + Sign In solid).
- `Not now` text link below.

### Home / Discover
- Indexed editorial sections `01 / TRENDING THIS WEEK`, `02 / YOUR LATEST ARRIVALS`.
- Hero photo with white-text overlay caption bottom-left.
- Horizontal product rail under each section.
- Tab bar text-only: `FOR YOU / DISCOVER / SHOP / ME` (4 tabs).

### PDP anatomy (very accordion-driven, differs from SSENSE)
1. Top: chevron back left, bag icon (with counter overlay) right.
2. Image carousel with dot pagination (no thumbnails). 5–7 dots typical.
3. Product title sentence case.
4. Price sentence case.
5. `Colour (1):` row + value ALL CAPS (`WHITE`) + filled-circle swatch beneath.
6. `Style: 3-14 YRS` dropdown row with chevron.
7. `Size:` row + `Size guide` link right.
8. Size grid as chips: `3Y 4Y 6Y 8Y 10Y 12Y 14Y`. Sold-out chips strikethrough at 40% opacity.
9. `FIND IN STORE` promo card (thumb + caps title + chevron + body line "Pick up in store near you").
10. `DESCRIPTION` accordion (chevron-down).
11. `DETAILS` accordion (e.g. `Machine wash`).
12. `FREE RETURNS` accordion ("Enjoy free returns on your order").
13. `COMPLIMENTARY GIFT PACKAGING` accordion with body and link to gift add-on.
14. Sticky bottom CTA: `ADD TO BAG` solid black + heart wishlist icon right.

### Empty Bag
- Top: `X` close, centered title `Shopping Bag` (sentence case here, not caps).
- Centered body: `There are no items in your bag.`
- Two stacked outline CTAs: `SHOP MEN`, `SHOP WOMEN`.

### Account / Settings
- Burberry circle logo with red 1-dot badge top.
- `ENHANCE YOUR EXPERIENCE` headline + body.
- `CONTINUE` solid black.
- `These can be configured in your settings` small body.
- `Your details` form with country dropdown (flag + label) and subscribe iOS-native toggle.

### What Piqlo borrows from Burberry
- Indexed editorial home sections (`01 / TRENDING THIS WEEK`).
- Accordion-driven PDP (Description, Details, Returns, Gift options, Find in store).
- Real-time form validation with green checks per rule satisfied.
- Color row ("Colour (1): WHITE") + circle swatch pattern.
- 50/50 outline+solid split for Register/Sign In.
- "Find in store near you" affordance card on PDP.
- Disabled state pattern (light gray bg, no border).

### What Piqlo doesn't take
- 4-tab bottom nav (Burberry has 4; Piqlo has 5: HOME / SHOP / WISHLIST / BAG / ACCOUNT to match HBX/SSENSE expectations).
- Title chips `Mr/Mrs/Ms/Miss` — Piqlo skips honorifics, uses just first name + last name.

---

## 3. Farfetch iOS — exhaustive

### Mobbin section inventory

Flows index (top-level, several with sub-flows):
- Onboarding
- Home > 20% off with free shipping (Filtering offer items) > New in > Style essentials > Sorting this week's highlighted shoes (Product detail)
- Search > Searching Farfetch with searchbar > Searching Farfetch with photo > Sale items (Sorting sale item by lowest price)
- Bag > Adjusting item quantity > Removing item from bag
- Brands
- Wishlist
- Profile
- Logging in

### Color
- Canvas pure white. Ink pure black.
- Accent: peach/pink `#FFD8CC` for promo banners (`Enjoy 20% off, plus free shipping`). This is the only premium app of the five with a soft non-monochrome accent baked into UI.
- Validation green check.
- Native iOS blue used inside system sheets (`Allow / Don't Allow`, `Cancel / Yes`).

### Typography
- Mixed editorial + sans system. Headlines like `WELCOME TO FARFETCH` are ALL CAPS in a heavier display weight, while body copy ("Experience the quickest way to shop, a personalized homepage and exclusive discounts") reads as a transitional **serif** — distinct from SSENSE/Burberry pure-sans.
- Sentence case button labels (`Shop Women`, `Shop Men`, `Notify Me`, `Sign In`, `Register`).
- Sentence case sheet titles (`Create an account`).
- Lighter overall visual weight than SSENSE.

### Buttons (every variant)
- Primary solid black with sentence-case label (`Notify Me`, `Sign In`).
- Outline buttons more common than SSENSE — `Shop Women`, `Shop Men`, `Register` are outlines with subtle 1pt black border, ~2pt corner radius (slightly softer than SSENSE's 0).
- iOS-native sheets used directly for system asks (Tracking, Notifications, Face ID).
- Banner pill `Enjoy 20% off, plus free shipping` — peach pill, sentence body, X dismiss right.

### Welcome
- Editorial photo top 50–60%.
- ALL CAPS heavy display centered or left.
- Body sentence-case serif under.
- Two horizontal outline buttons for gender split (Shop Women / Shop Men).

### Permissions / opt-ins
- `BE THE FIRST TO KNOW` ALL CAPS title.
- Body sentence case.
- 50/50 split: `Not now` naked text + `Notify Me` solid black.

### Sign in flow
- `FARFETCH` wordmark top.
- Peach promo pill `Enjoy 20% off, plus free shipping` directly below.
- `LET'S GET PERSONAL` ALL CAPS section title.
- Subhead sentence case `Sign in for a tailored shopping experience`.
- 50/50 split: `Register` outline + `Sign In` solid black.
- Below the fold: `Sign up to a tailored shopping experience` body + email field with green check.

### Create account form
- Sheet style with `X` close left, centered `Create an account` sentence-case title.
- Fields: First name, Last name, Email address, Password.
- Per-field green check icon when valid.
- `Show` toggle inside password field.
- Below: `Sign up for tailored new arrivals, exciting launches and exclusive early sale access. To opt out, click unsubscribe in our emails.` with iOS-native green toggle.
- Body footer: `By registering you agree with our Terms & Conditions and Privacy Policy.` (links underlined).

### Face ID prompt
- iOS-native sheet `Do you want to use Face ID to sign in?` with `Cancel / Yes` blue text.

### Home
- Tab bar 5 tabs (HOME / SHOP / SEARCH / BAG / ME or similar — sentence case + icons).
- Hero photos with overlays.
- "20% off with free shipping" deep-linked offer that surfaces on home.

### Bag
- Item card with thumb left + meta right.
- Quantity adjuster inline (-/+ chip controls).
- Remove triggered via swipe or chip.

### What Piqlo borrows from Farfetch
- Peach promo banner pattern for limited-time offers (subtle, dismissible).
- Sentence-case primary button labels as an alternative inside sheets/forms (still ALL CAPS for full-width primary CTAs).
- Outline + solid 50/50 pairing.
- iOS-native confirmation sheets — Piqlo will use them for destructive actions (Remove from Wishlist, Logout).
- Photo + text body for Welcome screen.

### What Piqlo skips
- The pure serif body in product copy is too magazine-like for a menswear retailer; Piqlo keeps sans throughout. Serif is reserved for one-off editorial micro-moments (drop landing page hero, special collection title).

---

## 4. Grailed iOS — exhaustive

### Mobbin section inventory

Flows: Onboarding / Discover / My Feed / Sell / Messages / Profile / Logging in.

### Color
- Canvas white, ink black.
- Sale red `#D62828` for sale prices.
- Strikethrough gray `#888888` on original price.
- Authenticated badge: black pill, white label.
- Free Shipping green badge `#0FA958` corner pill on listing photo.
- Expedited Delivery banner: green gradient bg, white label.

### Typography
- Sentence case for product titles (`Chrome Hearts Nail Ring`).
- Sentence case for brand names (`Chrome Hearts`) — Title Case, not ALL CAPS.
- ALL CAPS for filter chips (`SORT BY`, `SIZE`, `CATEGORY`, `PRICE`, `COND`).
- **Custom blackletter (Old English)** for editorial moments like `Yeat Doesn't Want Your Attention—That's Why He Has It` and `Dry Clean Only` collection title. This is unique among the five.
- Sans for UI.

### Buttons (every variant)
- 50/50 PDP CTA: `OFFER $656` outline + `BUY NOW` solid black, both ALL CAPS.
- Filter pills: light gray pill with chevron-down, ALL CAPS label.
- `FOLLOW` outline button used on brand profile and curated collection cards.
- Edit Profile outline button on user profile.

### PDP anatomy (strongest menswear PDP in the set)
1. Top: chevron back left, share + heart icons right.
2. Hero photo (raw seller-shot, often street/UGC style).
3. `AUTHENTICATED` black pill badge overlay top-left of photo.
4. Photo carousel with thumbnails.
5. Brand name `Chrome Hearts` (Title Case) + title `Nail Ring` (Title Case).
6. Meta line: `Men's ONE SIZE • Gently Used` — gender + size in caps, dot separator, condition in Title Case.
7. **Price stack:** `$729` red + `$1,000` strikethrough gray + `27% off` text. KEY pattern Piqlo adopts wholesale.
8. Shipping line: `+ $7 Shipping United States to United States ▾` expandable.
9. Klarna/BNPL promo: `Pay over time with Klarna. Learn more`.
10. Sticky 50/50 CTA: `OFFER $X` outline + `BUY NOW` solid.

### Brand profile
- Brand name title.
- Stats row: `68.4k Listings | 1M Followers | 9M Favorites` with K/M shorthand.
- `FOLLOW` outline button.
- `Related Designers` horizontal chip rail with brand thumbs.
- Filter chips horizontal scroll: `SORT BY / SIZE / CATEGORY / PRICE / COND`.
- 2-col grid of items.

### Editorial collection page
- `Editorial` eyebrow caps.
- Editorial title (sometimes blackletter): `Yeat for Grailed`, `Dry Clean Only`.
- 4-dot pagination indicator under hero.
- "Trending Searches" rail with 6–8 tag chips: `BAPE / CHROME HEARTS / ACRONYM / RICK OWENS`.
- "Trending: Apparel" section.
- Curated Collection card with `FOLLOW` button.

### Bottom tab bar (Grailed style)
- 5 tabs WITH icons + sentence-case labels: `My Feed / Discover / Sell / Messages / Profile`.
- Icons line-style ~24pt.

### Profile
- Avatar circle + handle (e.g. `alexsmithmobbin`).
- Stats row: `0.0 Reviews | 0 Followers | 0 Following`.
- `EDIT PROFILE` outline button.
- `Joined in 2025` body line + flag + country.
- Segmented tabs: `SELLING / FAVORITES / SAVED / CLOSET` (active = bold underline).
- Empty state: `You don't have any listings for sale` + `Go to the [⊕ Sell] tab to get started`.
- Below profile: `Notifications` section with `Complete Your Profile` row + `add` action chip.
- Green expedited banner: `You Qualified for Expedited Delivery`.
- `Tools` section: `Browse Sold Listings`, `Vacation Mode`.

### Order Confirmed sheet
- Sheet style with `X` close.
- Centered `Order Confirmed` title.
- `Thanks for shopping with Grailed!` body.
- Tracking-info note.
- Black avatar circle ↔ dotted line ↔ user avatar circle (Ships from / Shipping to).
- Item card: brand caps `CHAMPION × VINTAGE` + size `M`.
- Cost stack: `Listing Price $7 / Shipping Price $15 / Tax $0.66 / Order Total $22.66`.

### What Piqlo borrows from Grailed
- **Sale price stack** (red sale + gray strike + percent off) — adopted as `PriceTag` atom variant `sale`.
- Authenticated pill badge — adopted as `AuthenticityBadge` for verified-luxury items.
- Trending searches chip rail on Search empty state.
- Editorial collection landing page with optional display-font moment (Piqlo uses a single editorial display face like `EB Garamond` or a custom; restraint vs Grailed's blackletter).
- Brand profile pattern (stats row + Follow + filter chips + 2-col grid).
- Order confirmed sheet `from → to` dotted-line metaphor.

### What Piqlo doesn't take
- P2P listing/seller social patterns. Piqlo is brand-direct retail, not marketplace. No "My Feed", no "Sell", no follower counts.
- Blackletter type (too aggressive for menswear retail; Piqlo opts for restrained editorial serif at most).

---

## 5. HBX iOS — exhaustive (newest reference)

### Mobbin section inventory
- Tagline: `Globally curated fashion`.
- Categories visible: Clothing, Accessories, Shoes, Golf, Sale (red), Private Sale (red), Gift Cards.
- Loyalty program: `HBX PRO` with tiers (Silver visible).
- Flows index visible: Checking out a product / Signing up to HBX Pro / Home / Canceling an order / Updating a profile.

### Color
- Canvas white, ink black.
- Red accents for `SALE` and `PRIVATE SALE` nav items + sale labels.
- Free shipping progress bar: green `#0FA958` fill on light gray track.
- Order success green check (large, ~80pt circle outline).
- Status pills: green `NEW`, red `SALE`, gray `SOLD OUT`, green corner pill `FREE SHIPPING` on listing thumb.

### Typography
- Heavier ALL CAPS for product titles in PDP (`GRAPHIC T-SHIRT #16`) — differs from SSENSE/Burberry (sentence case) and Grailed (Title Case).
- Brand eyebrow caps (`HUMAN MADE`).
- Sentence case body.
- Tight letter spacing on product titles (closer to negative tracking).

### Buttons (every variant)
- Primary solid black `SECURE CHECKOUT` with lock icon prefix.
- Solid black `VIEW ORDER DETAILS`.
- Solid black `SAVE AND CONTINUE` for size-finder.
- Tab segmented with black underline on active (`FEATURED / NEW ARRIVALS / SALE / PRIVATE SAL...`).
- Bottom tab bar 5 tabs WITH icons: HOME / SHOP / WISHLISTS / BAG / ACCOUNT — small all-caps labels, BAG icon shows red dot when items present.

### PDP anatomy
1. Top: chevron back left, heart + share icons right.
2. Hero white-seamless product image carousel (dot pagination).
3. Brand eyebrow caps `HUMAN MADE`.
4. Product title ALL CAPS `GRAPHIC T-SHIRT #16`.
5. Price `$110`.
6. Newsletter line: `Subscribe to our newsletter to enjoy 10% off`.
7. SIZE | QUANTITY two-column row.
8. `ADD TO BAG` solid black sticky.

### Size finder (signature HBX pattern — Piqlo adopts)
- `FIND YOUR SIZE` sheet with `X` close right.
- Body: `Find the size that best fits you based on your body measurements.`
- Segmented tabs: `BASIC | ADVANCED`.
- Body type selector with 3 illustrations: `FLAT`, `AVERAGE`, `ROUND` (basic) / `NARROW`, `AVERAGE`, `BROAD` (advanced).
- Selection ring around chosen illustration.
- `SAVE AND CONTINUE` solid black bottom CTA.

### Shop (left-menu navigation)
- `MEN ▾` department dropdown top.
- `SHOP` page title.
- Search bar with magnifier + scan icon (camera/QR).
- Tabs: `CATEGORIES | BRANDS` (active underlined).
- Accordion list:
  - `CLOTHING ▸`
  - `ACCESSORIES ▸`
  - `SHOES ▸`
  - `GOLF ▸`
  - `SALE` (red label, no chevron — direct link)
  - `PRIVATE SALE` (red label, direct link)
  - `GIFT CARDS`

### Home anatomy
- HBX wordmark center top, MEN ▾ department dropdown left, heart + search icons right.
- Segmented tabs: `FEATURED / NEW ARRIVALS / SALE / PRIVATE SAL...` (active = black underline).
- 2-col grid: thumb + `BRAND CAPS` + `PRODUCT TITLE CAPS` + `$110` price (with `SOLD OUT` indicator when applicable).
- Section headers caps: `SPOTLIGHT : HUMAN MADE ›` (chevron right).
- `FEATURED BRANDS` rail of circular brand logos.
- `NEW ARRIVALS ›` chevron right.

### Bag anatomy (PIQLO ADOPTS WHOLESALE)
- Title `BAG` left, `EDIT` link right.
- **Free shipping progress bar**: `Spend $45.50 more to enjoy Free Shipping on this order` + green progress bar showing % of threshold met. KEY gamification pattern.
- Item card: thumb left + brand caps + title caps + size + return policy line + product ID + qty stepper + price (sale + strike if applicable).
- Country/Region row with chevron.
- `USE HYPECOINS` row — loyalty currency line item.
- `PROMO CODE` row.
- `USE GIFT CARD` row.
- Order Summary: `BAG SUBTOTAL / DISCOUNT / HBX PRO SILVER (loyalty %) / SHIPPING TOTAL / TAX / ORDER TOTAL`.
- Sticky bottom: `🔒 SECURE CHECKOUT` solid black.

### Order Complete (PIQLO ADOPTS)
- Large green check circle (outline only, not filled).
- `ORDER COMPLETE` ALL CAPS centered.
- Body: `Thank you! Your Order #: 2417827 has been placed. We will email your order confirmation shortly to alexsmith.mobbin@gmail.com`.
- `VIEW ORDER DETAILS` solid black button.
- Support body below.

### Account
- User card top with name, tier (Silver), `Level Progress` bar, `US$0 / US$2,000` toward next tier.
- Sections: ORDERS / ADDRESS BOOK / PAYMENT METHODS / LOGOUT / MORE HBX (DROPS, CUSTOMER INFORMATION).

### Order Detail
- `ORDER # 2417827` title.
- `Order Date: Oct 22, 2024 11:37`.
- `ORDER STATUS: 1 item`.
- `PROCESSING` eyebrow + last update time.
- Item card.
- `ORDER SUMMARY` block.

### Webview-based login (HBX uses hbx.com webview)
- `WELCOME TO HBX` ALL CAPS.
- Email + password fields with eyebrow caps labels.
- Social: `CONTINUE WITH APPLE / FACEBOOK / GOOGLE`.

### What Piqlo borrows from HBX (the most of any reference for new patterns)
- **Free shipping progress bar in Bag** — gamification, raises AOV.
- **HBX Pro tiered loyalty** rebranded as `Piqlo Atelier` (Silver / Gold / Atelier tiers, with progress bar in Account).
- **Body-type size finder** (Basic/Advanced segmented + 3 illustrated options) — pre-PDP onboarding, persisted as user preference.
- Brand circle rail.
- Indexed editorial home sections (`SPOTLIGHT : <BRAND>`).
- Red `SALE` / `PRIVATE SALE` direct nav items in Shop menu.
- Order Complete green-check-outline pattern (large, calm).
- Account user card with tier + level progress.

---

## 6. Cross-app comparison matrix

| Trait | SSENSE | Burberry | Farfetch | Grailed | HBX |
|---|---|---|---|---|---|
| Type system | Sans grotesque | Sans (custom) | Sans + serif body | Sans + blackletter editorial | Sans, heavier caps |
| Product title case | Sentence | Sentence | Sentence | Title Case | ALL CAPS |
| Brand name case | ALL CAPS | Sentence | ALL CAPS | Title Case | ALL CAPS |
| Button label case | ALL CAPS | ALL CAPS | Mixed (caps headline, sentence inside sheets) | ALL CAPS | ALL CAPS |
| Top nav | Text | Icon | Icon | Icon | Icon |
| Bottom tabs | 4 text | 4 text | 5 icon+label | 5 icon+label | 5 icon+label |
| PDP image | Hero + thumbs | Carousel + dots | Carousel + dots | Carousel + thumbs | Carousel + dots |
| PDP layout | Linear | Accordion-heavy | Linear | Linear | Linear |
| Color row | (none) | Yes (`Colour (1):` + swatch) | Yes | (often) | Yes |
| Size grid | Chip | Chip (year ranges) | Chip | Chip + condition | Chip |
| Sale price | Plain | (none observed) | (none observed) | **Red + strike + %** | Strike + % |
| Authenticity badge | (none) | (none) | (none) | **AUTHENTICATED pill** | (none) |
| Free ship progress | (none) | (none) | (none) | (none) | **Yes, green bar** |
| Loyalty tiers | (none) | (none) | Access (light) | (none) | **HBX Pro Silver/Gold** |
| Body-type size finder | (none) | (none) | (none) | (none) | **Yes** |
| Editorial display font | (none) | (none) | (none) | Blackletter | (none) |
| Promo banner | Sentence | (none) | **Peach pill** | (none) | (none) |
| Form validation | (basic) | **Real-time green checks per rule** | Per-field check | (none) | (basic) |

## 7. Patterns Piqlo synthesizes from the audit

The key non-obvious moves for Piqlo to feel like 200% of these references combined:

1. **SSENSE chrome + Burberry depth**: text-only top nav and bottom tabs (SSENSE), but PDP itself is accordion-rich (Burberry: Description / Details / Care / Returns / Gift / Find in store).
2. **Grailed price stack always-on**: sale and strikethrough is a first-class price variant, not a flag. Even non-sale items render via the same `PriceTag` atom for consistency.
3. **HBX free-ship bar in Bag**: green progress bar is the only sustained green in the app (along with form-validation check).
4. **HBX size finder pre-PDP**: capture body type once during Onboarding (Basic = Flat/Average/Round), persist via MMKV, and render PDP size grid with personalized "your fit" hinting badges.
5. **Burberry indexed home + SSENSE typography**: Home uses `01 / TRENDING IN MENSWEAR`, `02 / NEW THIS WEEK`, but eyebrow style is SSENSE (caps, +1.2pt tracking, weight 500).
6. **Farfetch peach promo**: kept as a single dismissible offer banner per session, animated in from top with subtle parallax, never blocking.
7. **One restrained editorial display face** (e.g. licensed `PP Editorial New` or `EB Garamond` for free) used only on the Welcome hero and on Drop landing pages — Piqlo's answer to Grailed's blackletter, but tasteful.
8. **Order Complete = large green outline check + calm copy + single dark CTA** (HBX). No confetti. No spinners. Restraint = luxury.

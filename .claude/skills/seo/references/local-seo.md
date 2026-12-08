# Local SEO

Sources: G-LOCAL, G-SPAM (doorways, keyword stuffing, fake reviews via the scam policy), G-SQEG (visit-in-person intent), G-GENAI (GBP in AI responses), Google Business Profile guidelines (**verify current text**), BK-DUM (local content).

For a 14-part local audit checklist, and the 2017 "8 local factors" list checked against current guidance, see `practitioner-frameworks.md` §4 [C-LOCAL17].

## 1. How local results work
Google states that local ranking depends mainly on **relevance, distance and prominence** (`[Official]`, from GBP help; verify the wording). Prominence includes reviews, links, mentions and overall web presence. Local results appear in the local pack, Maps, AI Overviews/AI Mode (using Business Profile data [G-GENAI]) and organic results.

## 2. Google Business Profile (GBP)
- **Eligibility:** the business has in-person contact with customers at its address, or serves customers at their locations (a service-area business, SAB). Virtual offices and coworking addresses without staffed presence break the guidelines.
- **Name:** the real-world business name. **No keyword stuffing** in the name. It violates the guidelines and invites suspensions and edits from competitors.
- **Categories:** the primary category is the most important choice. Add relevant secondary categories.
- **Also complete:** services/products, attributes, hours (including holiday hours), photos (real), description, booking links, Q&A (monitor it).
- **SAB:** hide the address and set service areas, staying reasonable.
- **Multi-location:** one profile per real location; bulk verification for 10+ locations. Keep data consistent with the location pages.
- **Reviews:**
  - Ask all customers (no gating).
  - Never buy reviews or offer incentives for positive reviews.
  - Never post reviews for your own business.
  - Respond professionally.
  - Fake reviews violate Google policy and, in many jurisdictions, consumer law. Examples: the US FTC rule on fake reviews (2024) and the UK Digital Markets, Competition and Consumers Act 2024 (fake-review provisions in force from 2025). Verify the current law in each market.
- Watch for suspensions and the reinstatement process. Document real-world proof: signage, utility bills, business registration (NTN or SECP registration in Pakistan, trade licence in the UAE).

## 3. Local landing pages
- One strong page per real location, or per genuinely served city or area *with unique value*:
  - Local team, address and map, local projects or case studies, local testimonials, area-specific pricing or regulations, directions, parking, photos.
- **Doorway risk:** near-identical city pages with only swapped names, especially for SABs with no presence there, can violate the doorway and scaled-content policies [G-SPAM]. If there's nothing unique to say about a city, don't make a page for it. Instead, list service areas on a service page.
- Use LocalBusiness schema (subtype) with consistent NAP, `geo`, `openingHoursSpecification`, `sameAs`.

## 4. Citations and NAP consistency
- Keep **Name, Address, Phone** consistent across the website, GBP, Apple Business Connect, Bing Places, major directories and industry or local directories.
- Market-specific citation sources (verify they are live and reputable):
  - **Pakistan:** Bing Places, Apple Business Connect, Yellow Pages-style directories, industry associations, Daraz (for sellers), OLX (classifieds), chambers of commerce.
  - **UAE/KSA:** Bing Places, Apple, Yelp-like regional directories, Dubizzle, government business registries.
  - **UK:** Yell, Thomson Local, Bing Places, Apple, industry bodies.
  - **US:** Yelp, BBB, Apple, Bing, industry and local directories.
- Quality over quantity. Citation building at scale on junk directories has little value and some risk.

## 5. Local content and links
- Local news, sponsorships (qualified), community events, local partners, local guides ("best areas to install solar in Karachi" only if genuinely useful), local data studies.
- Answer local questions: prices in the city, regulations, permits, seasonality (monsoon, summer load-shedding effects, etc.).

## 6. Measurement
- GBP Performance: searches, views, calls, website clicks, direction requests, bookings.
- GSC filtered by local pages; UTM-tag the GBP website link (e.g., `?utm_source=google&utm_medium=organic&utm_campaign=gbp`).
- Call tracking with a consistent primary number on GBP (if you use tracking, set it as primary and keep the main number as an additional phone).
- Rank tracking by grid/geo (Local Falcon-style tools). Results vary block by block, so present them as a map, not a single position.

## 7. Regional search behavior
- Mobile-first, map-heavy markets. WhatsApp as the conversion channel (Pakistan, India, Gulf, LATAM): add a click-to-WhatsApp CTA and track it.
- Local-language reviews and queries (Urdu/Roman Urdu, Arabic).
- Apple Maps share is higher in the US/UK on iOS. Check which map platforms the audience uses.

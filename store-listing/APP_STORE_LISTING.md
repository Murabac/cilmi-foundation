# App Store Connect: CILMI Foundation (iOS 1.1.0)

Bundle ID: `com.cilmifoundation.mobile` · Team: M2B TECH LTD (ZJVTP8U9P3)

Copy each block into the matching field. The limits are App Store Connect's.

## Images (in this folder)

| Where | Files | Size |
|---|---|---|
| iPhone 6.9" (required) | `app-store/iphone-6.9/01…06.png` | 1320×2868 |
| iPhone 6.5" | `app-store/iphone-6.5/01…06.png` | 1284×2778 |
| iPhone 6.1"/6.3" (Dynamic Island, medium display) | `app-store/iphone-6.3/01…06.png` | 1206×2622 |
| iPad 13" (required: the app also runs on iPad) | `app-store/ipad-13/01…06.png` | 2064×2752 |
| Header and Search Results (iOS 27+) | `app-store/header/universal-5244x2950.png` (one image for both). Or use the separate files `header-3840x1646.png` (21:9) and `search-3840x2560.png` (3:2) | 5244×2950 |
| App icon | already inside the build (`icons/app-store-icon-1024.png` for reference) | 1024×1024 |

Upload them in order 01 → 06. The screenshots use sample names (Axmed Cabdi and others), so no real family member's details appear on the store.

## App Information
- **Name** (max 30): `CILMI Foundation`
- **Subtitle** (max 30): `Family tree and contributions`
- **Primary category:** Lifestyle · **Secondary:** Finance
- **Content Rights:** No, the app doesn't show third-party content.
- **Age Rating:** answer "None" or "No" to everything → **4+**

## Version page → Product Page Information (English U.S.)

**Promotional Text** (max 170)
```
The private app for the Reer Ahmed Cilmi family: explore the family tree, see your lineage, and pay your monthly contribution with ZAAD or e-Dahab.
```

**Description** (max 4000)
```
CILMI Foundation is the private family app for Reer Ahmed Cilmi of Hargeisa, Somaliland, at home and in the diaspora.

It keeps the whole family in one place: who is who, how everyone is related, and how the family supports each other through monthly contributions and the family treasury.

WHAT YOU CAN DO
• Explore the family tree, generation by generation
• See your full lineage (abtirsiin) back to Ahmed Cilmi and share it
• Open any member's card and call them or message them on WhatsApp
• Pay your monthly contribution with ZAAD or e-Dahab, then tell the admins with one tap
• See your payment history
• Update your monthly status so the family knows how everyone is doing
• Use the app in Somali or English

FOR FAMILY ADMINS
• Approve or reject payment notices
• Track the family treasury: money in, money out and aid given
• Share the monthly contributions list on WhatsApp
• Monthly member status reports

The app is for members of the family. New members sign up with their phone number and are approved by a family admin before they can see family details.

Privacy: https://murabac.github.io/cilmi-foundation/privacy-policy.html
```

**Keywords** (max 100, commas, no spaces, don't repeat words from the name)
```
family,tree,lineage,abtirsiin,somali,somaliland,hargeisa,zaad,edahab,qaadhaan,contribution,reer
```

**Support URL:** `https://murabac.github.io/cilmi-foundation/`
**Marketing URL (optional):** leave empty
**Copyright:** `2026 M2B Tech Ltd`

## Pricing and Availability
- Price: **Free**
- **Distribution: Unlisted** is a good fit. The app stays on the App Store, but only people with the direct link can find it, so you share the link in the family WhatsApp group. To use it, request unlisted distribution from Apple once the app record exists. Otherwise choose Public.

## App Privacy
Privacy Policy URL: `https://murabac.github.io/cilmi-foundation/privacy-policy.html`

The app has no analytics, ads or tracking SDKs. Answer **No** to "Do you or your third-party partners use data for tracking?"

| Data type | Collected | Linked to user | Tracking | Purpose |
|---|---|---|---|---|
| Contact Info → Name | Yes | Yes | No | App Functionality |
| Contact Info → Phone Number | Yes | Yes | No | App Functionality |
| Contact Info → Other (city) | Yes | Yes | No | App Functionality |
| Financial Info → Other Financial Info (contribution amounts, payment references) | Yes | Yes | No | App Functionality |
| User Content → Photos (optional profile photo) | Yes | Yes | No | App Functionality |
| User Content → Other User Content (family links, monthly status, occupation, marital status) | Yes | Yes | No | App Functionality |
| Identifiers → User ID | Yes | Yes | No | App Functionality |

## App Review Information
- **Sign-in required: Yes.** You must give Apple a demo account, or the app will be rejected.
  Create a test member (for example the phone number `+252 63 000 0000` with its own password), approve it as a normal `family_member`, and enter its phone number and password here. Don't use a real person's account.
- **Notes:**
```
CILMI Foundation is a private app for one extended family (Reer Ahmed Cilmi, about 260 members) in Somaliland and the diaspora. It shows the family tree and lineage, lets members pay their monthly family contribution through the local mobile-money services ZAAD and e-Dahab (the app only opens the phone dialer with the payment code; no payment is processed inside the app and no digital goods are sold), and lets family admins track the family treasury.

New sign-ups must be approved by a family admin before they can see family details. The demo account above is already approved.

The app is in Somali by default. To switch to English, tap "English" below the sign-in form before signing in.

Account deletion: in the app, open the Aniga (profile) tab and tap "Delete my account" (Somali: "Tirtir akoonka"), then confirm. More details: https://murabac.github.io/cilmi-foundation/data-deletion.html
```
- **Contact:** your name, phone and email.

## Risks to fix or check before you submit
1. **In-app account deletion (guideline 5.1.1(v)): added.** Aniga tab → "Delete my account". It calls the `delete_my_account` RPC (`supabase/migrations/040_delete_my_account.sql`). **Run 040 in the Supabase SQL Editor before submitting**, and rebuild the IPA so the button is in the uploaded build.
2. **Private family app (guideline 4.2 / 3.2).** Reviewers sometimes reject apps that only a closed group can use. The review notes and the demo account above cover this. Unlisted distribution helps too.
3. **Screenshots are design renders.** They come from the approved redesign (`design/html`) with sample data, and they match the 1.1.0 screens. If Apple says they don't reflect the app, replace them with simulator captures made with the demo account.

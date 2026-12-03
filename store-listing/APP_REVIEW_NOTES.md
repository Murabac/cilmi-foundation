# App Review notes: CILMI Foundation (iOS 1.1.0)

This is the same format that answered Apple's "Guideline 2.1 – Information Needed" request for Xulka Quraada.
Sending it with the first submission usually saves a round of questions.

**Where it goes:** App Store Connect → version page (1.1.0) → **App Review Information**
- **Notes:** paste the block below and fill in the [BRACKETS].
- **Attachment:** upload the screen recording, or put its link in the notes. If you use a Google Drive link,
  set sharing to "Anyone with the link".
- **Sign-in required:** keep it ticked, with the demo account's phone number and password.

If Apple has already sent the request, reply to their message in **App Review** with the same text and
the recording, select the build, then click **Resubmit to App Review**.

## What the recording should show (physical iPhone)

1. Open the app, switch the language (English / Af-Soomaali) below the sign-in form, and sign in with the demo account
2. Home: the contribution card and family stats
3. Qoyska tab → Geed (tree): move up a generation and into a branch
4. Abtirsiin (lineage): the full nasab line and Share
5. Tap a member → member card → Call and WhatsApp buttons (you can cancel before calling)
6. Bixi tab: choose ZAAD or e-Dahab → "Hadda bixi" opens the phone dialer with the code → go back → "Waan bixiyay"
7. Aniga tab → "Tirtir akoonka" (Delete my account) → confirm. You're signed out.

Record step 7 last, with a throwaway test account, not the demo account you give Apple.
Run migration 040 in Supabase before recording, or step 7 fails.

## Notes block (about 2,600 characters, limit 4,000)

```
1. SCREEN RECORDING
Recorded on a physical [iPhone model] running iOS [version]: [VIDEO LINK]
It shows: switching language (Somali / English) and signing in; the home screen; browsing the family tree generation by generation; the lineage (abtirsiin) view and sharing it; opening a member's card with call and WhatsApp buttons; paying the monthly contribution with ZAAD or e-Dahab (the app opens the phone dialer with the payment code) and tapping "I've paid"; and deleting the account (Aniga tab > Delete my account).

2. PURPOSE AND AUDIENCE
CILMI Foundation is a private app for one extended family, Reer Ahmed Cilmi (about 260 members) in Hargeisa, Somaliland, and the diaspora. It replaces paper records and WhatsApp lists: members see the family tree and their lineage, pay their monthly family contribution, and family admins keep track of payments, the family treasury and members' welfare. There are no ads.

3. HOW TO USE THE APP
Sign-in is required, because the app shows private family information. New sign-ups claim their name in the family tree and are approved by a family admin before they can see family details. The demo account is already approved:
Phone: [DEMO PHONE]
Password: [DEMO PASSWORD]
The app opens in Somali. To use English, tap "English" below the sign-in form before signing in.
Account deletion: Aniga (profile) tab > Delete my account, then confirm. It removes the phone number, email, photo, occupation and city, unlinks the login from the family tree and signs the user out. Details: https://murabac.github.io/cilmi-foundation/data-deletion.html

4. PAYMENTS
Members pay their monthly family contribution through ZAAD or e-Dahab, the local mobile-money services in Somaliland. The app only opens the phone's dialer with the payment code; no payment is processed inside the app, no card details are collected, and no digital goods or features are sold. The contribution goes to the family's own mutual-aid fund. Members then tap "I've paid" so an admin can confirm it.

5. EXTERNAL SERVICES
- Supabase (database, sign-in and profile photo storage).
- Google Fonts, for loading typefaces.
- The phone dialer (ZAAD / e-Dahab codes) and WhatsApp, opened through links.
The app has no third-party login, payment processor, analytics, advertising, crash reporting or AI services.

6. REGIONAL DIFFERENCES
None. The app is the same in every region. It is offered in Somali and English.

7. CONTENT
All content is the family's own data, entered by members and family admins. There is no public posting, chat or messaging between users. Member details and photos are visible only to approved family members, and admins can edit or remove any member's details.
```

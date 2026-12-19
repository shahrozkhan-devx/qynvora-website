# Qynvora Solutions

Responsive company website with a small Express backend for contact inquiries.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set the Resend credentials below.
3. Run `npm run dev` and open the local URL printed by the server.

## Contact email setup

The contact form sends submissions through the Express API and Resend. Set:

- `RESEND_API_KEY` to a Resend API key.
- `CONTACT_FROM` to a sender address on a domain verified with Resend.
- `CONTACT_TO` to the inbox that should receive inquiries.
- `WEBSITE_URL` to the public website URL shown in customer confirmations.

After the team email is delivered, the API sends the customer a styled receipt confirmation with a reference ID and a copy of their inquiry. This confirms receipt; it does not require the customer to complete an OTP or click a verification link. If the team email fails, the form displays the API's error. If only the customer confirmation fails, the inquiry remains received and the form explains that the confirmation could not be sent.

Resend requires a verified sending domain to deliver confirmation emails to arbitrary customer addresses; its `onboarding@resend.dev` sender is for testing only. The site does not store submissions and has no authentication or database.

## Notifications and privacy preferences

Contact and Salesforce inquiry forms show validation and delivery errors inline, and show a reference plus email-delivery status after submission. This avoids stacking duplicate pop-up notifications over the form. Cookie preference changes do not create success toasts; storage failures remain visible in the preferences UI.

Cookie preferences are stored in browser `localStorage` with a consent version and timestamp. The site uses one app-wide light/dark theme across all pages; the functional category controls whether the selected theme is remembered between visits. No analytics, marketing, or advertising trackers are currently connected or loaded; those consent choices are recorded only and do not activate third-party scripts.

## Production

Build the static site with `npm run build`, then run `npm start` with the same environment variables configured in the hosting environment.

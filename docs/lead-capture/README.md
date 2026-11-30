# Lead capture: Google Sheet setup (for Phiwe)

The website has two forms that save to a Google Sheet:

- **Shop sign-up** ("Be part of the Zdrawer ecosystem.", at the end of every page) → tab **Merchants**
- **Customer sign-up** ("Get your Zdrawer.", end of For people) → tab **Customers**

Until the steps below are done, the forms still work: people see "We'll be in touch. Or WhatsApp us" with the number, and the lead is printed in the website's server log (the terminal running `npm run dev`, or the hosting logs once it's online). **Nothing is saved to the Sheet yet.**

Decided 30 Nov 2026: Google Sheets for now, Supabase later.

## Steps (about 10 minutes, once)

1. **Create the Sheet.** In Google Drive, make a new Google Sheet named `Zdrawer leads`. Use the Google account that should own the leads. The two tabs are created by themselves on the first lead.
2. **Add the script.** In the Sheet: **Extensions → Apps Script**. Delete what's there, paste everything from `apps-script.gs` (this folder) and click **Save**.
3. **Make a secret.** Think of a long random password (30+ characters, letters and numbers). In Apps Script: **Project Settings (gear icon) → Script properties → Add script property**. Name: `WEBHOOK_SECRET`. Value: your secret. Save.
4. **Deploy as a web app.** **Deploy → New deployment → gear icon → Web app**.
   - Description: `Zdrawer leads`
   - Execute as: **Me**
   - Who has access: **Anyone**. This is needed so the website can reach it; the secret is what keeps others out.
   - Click **Deploy**, allow the permissions Google asks for, and **copy the Web app URL** (it ends in `/exec`).
5. **Check it.** Open the Web app URL in your browser. You should see `{"ok":true,"service":"zdrawer-leads"}`.
6. **Connect the website.** In the `website` folder, create a file named `.env.local` with two lines:

   ```
   SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/…/exec
   SHEETS_WEBHOOK_SECRET=the-same-secret-as-step-3
   ```

   `.env.local` is ignored by git, so the secret never goes to GitHub. Restart `npm run dev` afterwards.
7. **Test.** Send one form on each page. A row should appear in **Merchants** and **Customers**. Delete the test rows.
8. **When the site goes online (Vercel):** add the same two values under Project → Settings → Environment Variables.

## Sheet columns

- **Merchants:** Submitted (UTC) · Shop name · Owner name · Industry · Industry (other) · Area / suburb · Phone · Email · Consent · Page · Status · Notes
- **Customers:** Submitted (UTC) · First name · Surname · Phone · Email · Consent · Page · Status · Notes

The customer form has no consent tick box: a notice under the button says how the details are used, and the Consent column reads `notice shown`. Ask the founder/attorney to confirm this is enough under POPIA.

No ID number is collected on the website. Per the parked sign-up model, the ID is asked only when an account is actually created, after a one-time code.

The tabs and headers are made by the script on the first lead. If you created a Merchants or Customers tab with older columns, delete or rename it so the script makes a fresh one.

## Good to know

- The phone number shown on the site is a placeholder for now. Change it in one place: `PHONE_LOCAL` in `website/lib/lead.ts`.
- If you change the script later, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.
- If the Sheet can't be reached, the form tells the person to WhatsApp you instead, and the lead is written to the server log so it can be recovered.
- Phone numbers are saved as text, so leading zeros stay (`0821234567`).
- The `Status` and `Notes` columns are for you: e.g. New → Called → Interested → Signed.
- POPIA: people tick a consent box before sending. Only use the details to talk about joining Zdrawer, and delete a row if someone asks.
- Each IP address can send 5 forms per 10 minutes (spam protection), and a hidden "website" field catches simple bots.

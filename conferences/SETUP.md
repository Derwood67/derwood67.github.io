# Parent Conference Sign-Up — turning on bookings

The page at `/conferences/` saves bookings to a Google Sheet you own, so every family sees taken times blocked out.

1. Make a new Google Sheet (for example "Conference Sign-Ups").
2. Extensions → Apps Script. Delete what's there and paste in everything from `Code.gs`.
3. Change `TEACHER_CODE = 'change-me'` to your teacher code. Save.
4. Choose `setup` in the toolbar and press Run once (allow access when Google asks).
5. Deploy → New deployment → Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy and copy the URL that ends in `/exec`.
6. Paste that URL into `conferences/config.js` between the quotes and push it live (or ask Claude to).

Teacher view: open `/conferences/#teacher` and enter your teacher code to see names, contacts and requests, remove a booking, or download all bookings as an `.ics` file to import into Outlook.

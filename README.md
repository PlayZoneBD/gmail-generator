
# USA Random Email Generator

Static HTML/JS tool to generate realistic-looking US-style email addresses
for testing and practice (NOT for real-world cold spam).

## Features

- Mixed male/female US first names + common US surnames
- Domains: gmail.com, outlook.com, yahoo.com, icloud.com, aol.com
- About 70% of usernames are name-only (no digits)
- About 30% of usernames include a small 2-digit number (10–99)
- One-click text export (`emails.txt`)

## Files

- `index.html` – main UI page
- `script.js` – generator logic
- `dataset.json` – names, surnames, format patterns, domain weights

## How to use with GitHub Pages

1. Create a new GitHub repository (public).
2. Upload these three files: `index.html`, `script.js`, `dataset.json`.
3. Commit & push.
4. In **Settings → Pages**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main` (or `master`) and root directory `/`
5. Save – after a minute GitHub Pages will give you a live URL.

Open that URL and you will see the generator.

## Important

Use this only for:

- local testing
- email validation
- UI/demo data
- email marketing practice (structure, tools, flows)

Do **not** use randomly generated emails for sending real, unsolicited bulk mail.

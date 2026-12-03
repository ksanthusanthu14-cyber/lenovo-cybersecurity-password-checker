# PassGuard — Password Strength Checker

A privacy-first, browser-based password strength checker and secure password generator created for the Lenovo Bharat Cares Cybersecurity Capstone Project.

## Features
- Password strength guidance with a 0–100 heuristic score.
- Checklist for length, uppercase, lowercase, digits, symbols, and obvious patterns.
- Recommendations when requirements are missing.
- Password generator with adjustable length (12–32) and character-set options.
- Cryptographically secure random bytes through the browser Web Crypto API.
- Copy-to-clipboard support.
- Responsive layout for desktop and mobile.
- No backend, analytics, network requests, or password storage.

## Run the application
Open `index.html` in a modern browser. For local development, run `python -m http.server 8000` and visit `http://localhost:8000`.

## Project files
- `index.html` — application structure.
- `styles.css` — responsive interface styling.
- `script.js` — password analysis and generation logic.
- `docs/Project_Report.md` — report source.
- `screenshots/` — application evidence screenshots.

## Security and limitations
- Password analysis is performed in the browser; this project does not transmit or store entered passwords.
- The score is an educational heuristic, not a formal entropy calculation or guarantee against cracking.
- Common-password and sequence checks are illustrative, not a comprehensive breached-password database.
- Generated passwords use `crypto.getRandomValues`; use a modern browser and password manager.
- Clipboard access may require HTTPS or localhost. If unavailable, select and copy manually.

## Test checklist
1. Load the page and confirm the initial state is “Not analysed”.
2. Enter `password123`; confirm it is flagged as weak/common.
3. Enter a long mixed-character sample; confirm checklist items update.
4. Toggle Show/Hide.
5. Change generator length and character-set options; generate a password.
6. Copy the generated password.
7. Disable all character sets; confirm a validation message.
8. Resize to mobile width and confirm panels stack.

Do not upload real passwords or personal credentials.

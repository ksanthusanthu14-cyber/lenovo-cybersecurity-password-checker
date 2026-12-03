# PassGuard testing record

Testing was performed by the project owner in Chrome on an Android phone using the published GitHub Pages website.

| Test | Observed result | Status |
|---|---|---|
| Published application launch | PassGuard loaded and displayed its responsive mobile layout | Passed |
| Weak/common password: `password123` | Score 33/100; label “Very weak”; lowercase and number checks passed; common-password warning displayed | Passed |
| Strong mixed-character sample | Score 100/100; label “Strong”; all six checklist items passed | Passed |
| Password generator | At length 18, all four character groups were selected and a generated password appeared in the output field | Passed |
| Screenshot capture on Android | Device displayed “Unable to capture screenshot due to app restrictions”; test results were still visible in the shared screen image | Capture restricted |
| Clipboard copy behavior | Awaiting user confirmation | Pending |
| Automated tests | Not implemented | Pending |

## Test notes
- Only dummy passwords were used for these tests. Never use real account passwords for demonstrations.
- The score is an educational heuristic, not a formal entropy measurement or a guarantee against compromise.
- The strong-password test returned 100/100 with all six criteria marked as satisfied.
- The generator test visibly produced a password at the selected length of 18, with uppercase, lowercase, numbers, and symbols enabled.
- The generated sample was visible in a shared image; do not use that sample for any real account. Generate a fresh password for any actual use.
- The Android screenshot restriction was not bypassed.

## Remaining checks
1. Verify clipboard copy behavior.
2. Optionally verify generator validation with all character groups disabled.
3. Add automated tests if time permits.

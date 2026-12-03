# PassGuard testing record

Testing was performed by the project owner in Chrome on an Android phone using the published GitHub Pages website.

| Test | Observed result | Status |
|---|---|---|
| Published application launch | PassGuard loaded and displayed its responsive mobile layout | Passed |
| Weak/common password: `password123` | Score 33/100; label “Very weak”; lowercase and number checks passed; common-password warning displayed | Passed |
| Strong mixed-character sample | Score 100/100; label “Strong”; all six checklist items passed | Passed |
| Screenshot capture on Android | Device displayed “Unable to capture screenshot due to app restrictions”; test results were still visible in the shared screen image | Capture restricted |
| Password generator | Earlier project owner confirmation says generation works; detailed live test evidence still to be recorded | Owner-reported |
| Clipboard edge cases | Not independently verified | Pending |
| Automated tests | Not implemented | Pending |

## Test notes
- Only dummy passwords were used for these tests. Never use real account passwords for demonstrations.
- The score is an educational heuristic, not a formal entropy measurement or a guarantee against compromise.
- The strong-password test used a generated dummy sample and returned 100/100 with all six criteria marked as satisfied.
- The Android screenshot restriction was not bypassed.

## Remaining checks
1. Verify password generator settings and output on the live website.
2. Verify clipboard copy behavior.
3. Add automated tests if time permits.

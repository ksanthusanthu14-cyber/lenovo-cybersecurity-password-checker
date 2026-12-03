# Password Strength Checker and Secure Password Generator

**Lenovo Bharat Cares — Cybersecurity Capstone Project**  
**Student:** K. Santhosh  
**Institution:** AMC ENGINEERING COLLEGE  
**Date:** 4 December 2026

## 1. Selected Problem Statement and Reason for Selection
**Area:** Cyber Security Awareness / Password Management  
**Problem statement:** Users create weak and predictable passwords repeatedly, which can make accounts easier to compromise.  
**Reason for selection:** Passwords are a common first layer of account protection. Users may not understand password length, character variety, predictable patterns, or the importance of using unique passwords. PassGuard turns these ideas into an interactive educational tool.

## 2. Problem Statement Explanation
Some users choose short, reused, common, or predictable passwords. Such choices can make accounts more vulnerable to guessing and automated password attacks. This problem can occur across websites, email accounts, social media, educational portals, and other password-based services. Anyone who creates or manages online accounts can be affected. If an attacker obtains or guesses a password, the attacker may gain unauthorized access to the associated account and information. Reusing one password can increase the impact when a different service is compromised.

## 3. Project Objective and Proposed Solution
**Objective:** Develop a simple, responsive web application that educates users about password quality and helps them create stronger, unique passwords.

**Proposed solution:** PassGuard provides (1) a password strength checker that evaluates length, uppercase letters, lowercase letters, digits, symbols, and a small set of common or obvious patterns; and (2) a password generator that creates random passwords from user-selected character groups using the browser's Web Crypto API.

**Privacy approach:** The application runs locally in the browser. It does not send entered passwords to a server or save them in browser storage.

**How it works:** The user enters a sample password; JavaScript evaluates it against checklist rules; the interface displays a heuristic score, strength label, and suggestions; the user selects a length and character groups; Web Crypto random values select and shuffle characters; the user can copy the generated password and store it in a password manager.

## 4. Main Project Features
- Six password-quality checks and a heuristic strength score.
- Actionable suggestions based on failed checks.
- Random password generation using Web Crypto API.
- Adjustable length from 12 to 32 characters.
- Selectable uppercase, lowercase, number, and symbol groups.
- Show/Hide control and clipboard copy support.
- Responsive mobile and desktop interface.
- Local-only operation without password transmission or storage.

## 5. Technology Stack
| Technology | Purpose |
|---|---|
| HTML5 | Page structure and accessible controls |
| CSS3 | Responsive layout and styling |
| JavaScript | Analysis, validation, generation, and interactions |
| Web Crypto API | Cryptographically secure random bytes |
| Modern browser | Runs the application locally |
| Git and GitHub | Version control and source hosting |

## 6. Application Screenshots (Proof of Work)
**Status: Pending.** Add genuine screenshots captured from the running application:
1. Initial application screen.
2. Weak-password analysis and suggestions.
3. Strong-password analysis and checklist.
4. Generated password and generator settings.
5. Mobile responsive view.

Do not present illustrative mockups or generated examples as screenshots of the student's phone. If browser-rendered evidence is used, label it clearly as a browser capture.

## 7. Open-Source Repository
https://github.com/ksanthusanthu14-cyber/lenovo-cybersecurity-password-checker

The repository includes the HTML, CSS, JavaScript, README, testing notes, and submission checklist.

## 8. Testing and Results
The project owner reported that the application launches in the Android browser/editor environment and that password analysis and password generation work.

Suggested test cases: empty field shows “Not analysed”; a common sample such as `password123` is flagged; mixed-character input updates the checklist; Show/Hide toggles visibility; Generate creates a password from selected character groups; disabling all groups displays validation; Copy copies when clipboard access is available; and the layout adapts to a mobile viewport.

**Evidence note:** This summary reflects the project owner's reported checks. Clipboard edge cases and automated tests have not been independently verified or completed.

## 9. Conclusion and Summary
PassGuard demonstrates basic password-security principles through an interactive browser application. It helps users identify weak password characteristics and generate random passwords using the Web Crypto API. Its local-only design avoids sending password input to a remote server. The project provides a practical learning example of cybersecurity awareness and front-end development.

## 10. Future Scope
- Add a larger local dictionary of common passwords.
- Add passphrase generation using a curated word list.
- Consider a privacy-preserving breached-password check with clear user consent.
- Add multilingual guidance and accessibility improvements.
- Conduct usability testing and document feedback.
- Add automated unit tests.

## Important Limitation
The strength score is an educational heuristic. It is not a formal measurement of password entropy, does not compare against a comprehensive breached-password corpus, and cannot guarantee that a password is secure. Users should use unique passwords, a reputable password manager, and multi-factor authentication where possible.

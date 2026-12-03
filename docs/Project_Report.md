# Password Strength Checker and Secure Password Generator

**Lenovo Bharat Cares — Cybersecurity Capstone Project**  
**Project type:** Browser-based cybersecurity awareness application  
**Student:** [Your Full Name]  
**Institution:** [Your College Name]  
**Date:** [Submission Date]

## 1. Selected Problem Statement and Reason for Selection

**Area:** Cyber Security Awareness / Password Management  
**Problem statement:** Users create weak and predictable passwords repeatedly, which can make accounts easier to compromise.  
**Reason for selection:** Passwords are a common first layer of account protection. Users may not understand password length, character variety, predictable patterns, or the importance of using unique passwords. This project turns those ideas into an interactive educational tool.

## 2. Problem Statement Explanation

Some users choose short, reused, common, or predictable passwords. Such choices can make accounts more vulnerable to guessing and automated password attacks. The problem can occur across websites, email accounts, social media, educational portals, and other services that use password-based authentication. Anyone who creates or manages online accounts can be affected.

If an attacker obtains or guesses a password, the attacker may gain unauthorized access to the associated account and information. Reusing one password can also increase the impact when a different service is compromised.

## 3. Project Objective and Proposed Solution

### Objective
To develop a simple, responsive web application that educates users about password quality and helps them create stronger, unique passwords.

### Proposed solution
PassGuard provides two tools in one browser page:
1. A password strength checker that evaluates length, uppercase letters, lowercase letters, digits, symbols, and a small set of common or obvious patterns.
2. A password generator that creates random passwords from user-selected character groups using the browser's Web Crypto API.

The application runs locally in the browser. It does not send entered passwords to a server or save them in browser storage.

### How the system works
1. The user enters a sample password in the checker.
2. JavaScript evaluates the password against the checklist rules.
3. The interface displays a heuristic score, strength label, and improvement suggestions.
4. The user selects a desired password length and character groups in the generator.
5. The browser's cryptographically secure random-number generator selects characters and shuffles the result.
6. The user can copy the generated password and store it in a password manager.

## 4. Main Project Features

- Password analysis and a 0–100 heuristic strength indicator.
- Six-item security checklist and improvement feedback.
- Secure random password generation using Web Crypto API.
- Adjustable length from 12 to 32 characters.
- Selectable uppercase, lowercase, number, and symbol groups.
- Show/Hide control and clipboard copy support.
- Responsive mobile and desktop interface.
- Local-only processing without password transmission or storage.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and accessible form controls |
| CSS3 | Responsive layout and styling |
| JavaScript | Password analysis, validation, generation, and interactions |
| Web Crypto API | Cryptographically secure random bytes |
| Modern web browser | Runs the application locally |
| GitHub | Source-code hosting and version control |

## 6. Application Screenshots

Add genuine screenshots captured from the running application:
1. Initial application screen.
2. Weak password analysis.
3. Strong password analysis.
4. Generated password and generator settings.
5. Mobile responsive view.

Screenshots have not yet been added to this repository.

## 7. Open-Source Repository

Repository: https://github.com/ksanthusanthu14-cyber/lenovo-cybersecurity-password-checker

## 8. Testing and Results

The project owner reports that the application opens and that password analysis and password generation functions work in the Android browser/editor environment. Capture and attach evidence screenshots when available.

| Test | Expected result |
|---|---|
| Empty password field | Shows “Not analysed” |
| Common password such as `password123` | Flags weak/common characteristics |
| Mixed-character sample | Checklist updates |
| Show/Hide button | Toggles password visibility |
| Generate button | Creates a password using selected character groups |
| All character groups disabled | Displays a validation message |
| Copy button | Copies when clipboard permission is available |
| Mobile viewport | Panels stack and remain usable |

## 9. Conclusion and Summary

PassGuard demonstrates basic password-security principles through an interactive browser application. It helps users identify weak password characteristics and generate random passwords using the Web Crypto API. Its local-only design avoids sending password input to a remote server. The project provides a practical learning example of cybersecurity awareness and front-end development.

## 10. Future Scope

- Add a larger local dictionary of common passwords.
- Add passphrase generation using a curated word list.
- Add multilingual guidance and accessibility improvements.
- Conduct usability testing with students and document feedback.
- Add automated unit tests for analysis and generation logic.

## Important Limitation

The strength score is an educational heuristic. It is not a formal measurement of password entropy, does not compare against a comprehensive breached-password corpus, and cannot guarantee that a password is secure. Users should use unique passwords, a reputable password manager, and multi-factor authentication where possible.

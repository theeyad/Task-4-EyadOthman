# DecodeLabs // Premium Bank Loan Checkpoint

A premium, luxury-themed loan checkpoint interface built for **DecodeLabs Industrial Training Kit (Project 4: Form Design & Validation)**. The project integrates clean semantic structures, custom JavaScript validation rules, and extensive ARIA-driven accessibility patterns using a dark luxury visual design.

## 💎 Design System & Palette

The visual design is aligned with the luxury brand guidelines:
*   **Surface Base**: Pitch Black (`#000000`) with a subtle tech grid overlay.
*   **Card Layers**: Matte Zinc (`#0A0A0A` & `#121212`) with sharp borders.
*   **Primary Elements**: Off-White (`#FAFAFA`) representing modern, premium visuals.
*   **Typography**:
    *   *Display / Headings*: **Oswald** (modern, bold, expressive typography).
    *   *System Elements & Numeric Inputs*: **JetBrains Mono** (monospaced structure).
    *   *Body / UI Text*: **Inter** (high-contrast legibility).

## 🚀 Key Features

*   **Polite Blur-Exit Validation**: Fields are only verified when the user exits the input (`blur`), preventing disruptive real-time screen-reader announcements while typing. Once a field is invalid/dirty, validation updates dynamically on input.
*   **Strict Security Regex**:
    *   **Legal Name**: Minimum 3 characters, alphabetic characters and spaces only.
    *   **Secure Email Address**: Checked against RFC 5322 compliant regex.
    *   **Allocation Amount**: Range constraints ($1,000 to $1,000,000 USD).
    *   **Cipher Password**: Checks for 8+ characters, uppercase letter, lowercase letter, digit, and special symbol.
*   **Dynamic Password Toggles**: Show/hide credentials with corresponding ARIA attribute modifications.
*   **Robust Accessibility**: Linked using `aria-describedby` error labels, `aria-invalid` state tracking, and a global `aria-live="assertive"` announcer for alerts.

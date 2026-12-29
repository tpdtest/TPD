# The Privacy Desk — Modular Edition (GitHub Pages Ready)

A 100% static, zero-tracker, zero-CDN, browser-local digital privacy website with **13 flagship privacy tools**, **35+ vetted privacy alternatives with official inline brand icons**, **interactive checklists**, **global Quick Search (`Ctrl+K`)**, and a **modular data-driven architecture** so you never have to edit multiple HTML files when adding new tools, resources, or blog posts.

## What's New & Upgraded
- **Modular Zero-Build Architecture:**
  - `site-config.js` — Edit contact email, navigation, or any of the 19 social links once → updates EVERY page automatically.
  - `tools-data.js` — Add 1 object to register a new tool → automatically updates `tools.html`, every page's Footer, Home featured cards, and `Ctrl+K` Quick Search!
  - `layout.js` — Shared Header, Mobile Menu, 4-Column Footer, and Global Quick Search (`Ctrl+K`) rendered dynamically on every page.
  - `brand-icons.js` — Self-contained official SVG brand icons (Proton Mail, Proton Pass, Proton VPN, Proton Drive, Tuta, Firefox, Brave, Signal, Bitwarden, Mullvad, Tor, DuckDuckGo, SimpleLogin, uBlock Origin, etc.) with zero external CDN requests.
- **13 Powerful Browser-Local Privacy Tools (`tools/`):**
  1. **Password & Token Generator** *(Upgraded)* — Random, Memorable, Cryptographic PIN, and API/Hex/Base64URL Token modes + custom exclude chars + `.txt` bulk export.
  2. **Local Text & File Encryptor (AES-GCM)** *(Upgraded)* — Upgraded to 600,000-iteration PBKDF2-SHA256 + **Local File Encryption/Decryption (`.tpdenc`)** + auto-detect ciphertext.
  3. **URL Tracking Cleaner & Safety Inspector** *(Upgraded)* — 120+ trackers stripped, Google/Facebook/YouTube/Outlook redirect unwrapper, Amazon shortener, and Punycode/phishing safety warnings.
  4. **Browser Fingerprint Checker** *(Upgraded)* — Added local AudioContext hash, system font probe, WebRTC check, and tailored hardening recommendations.
  5. **File & Text Hash Verifier (SHA-256 / SHA-512 / SHA-1)** *(New)* — Drag-and-drop file hashing + instant cryptographic match/mismatch verifier.
  6. **Local 2FA (TOTP) Generator** *(New)* — Pure client-side RFC 6238 authenticator with live countdown and previous/next code windows.
  7. **Interactive Privacy Checkup** *(New)* — 18-point self-audit across 6 domains with 0–100 SVG Score Gauge and downloadable report.
  8. **Photo Metadata / EXIF Remover**
  9. **Private QR Code Generator**
  10. **Password Strength & Entropy Checker**
  11. **Passphrase Generator**
  12. **Username Generator**
  13. **Email Alias Helper**
- **Upgraded Resources & Blog:**
  - Live search, level filters, Open Source & Free Tier toggles, official brand icons, jurisdiction/platform tags, and interactive Starter Pack progress checklists saved locally.
  - Rich blog articles with automatic reading time, `#tags`, subheadings, bullet lists, and callout tips.

## Easy Content Updates
See **[`HOW-TO-ADD-CONTENT.md`](HOW-TO-ADD-CONTENT.md)** for copy-paste templates to add new Tools, Resources (with official icons), or Blog Posts directly on GitHub without touching core code.

## Deploy on GitHub Pages
Upload all files and folders (`assets/`, `fonts/`, `tools/`) to the root of your repository, then set **Settings → Pages → Branch: `main` / `(root)`**.

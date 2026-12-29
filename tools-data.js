/**
 * THE PRIVACY DESK — PRIVACY TOOLS REGISTRY (EASY TO EDIT)
 * ============================================================
 * How to add a Privacy Tool in the future (without touching core code):
 * 1. Copy `tools/_tool-template.html` to `tools/your-tool.html` and add your tool UI/JS.
 * 2. Add ONE object to `window.TPD_TOOLS` below.
 * 3. Commit! Your tool will AUTOMATICALLY appear in:
 *    - The Privacy Tools Hub (`tools.html`) with category filter & search
 *    - The Footer on EVERY page across the site
 *    - The More Privacy Tools switcher bar
 *    - The Global Quick Search (`Ctrl+K`)
 *
 * Template:
 * {
 *   id: "my-tool",
 *   name: "My Privacy Tool",
 *   href: "tools/my-tool.html",
 *   category: "Credentials", // Credentials | Encryption & Integrity | Web & Tracking | Media & QR | Audit & Checkup
 *   badge: "100% Local",
 *   featured: false,
 *   desc: "Short 1-sentence description of what the tool does locally.",
 *   keywords: "keyword1 keyword2",
 *   icon: "shieldLock" // lock | qr | camera | shieldLock | gauge | user | list | link | fingerprint | mail | hash | key2fa | checkup
 * },
 */

window.TPD_TOOL_ICONS = {
  lock: '<path d="M12 2a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3H9zm3 4a1.75 1.75 0 0 1 1 3.18V19h-2v-1.82A1.75 1.75 0 0 1 12 14z"/>',
  qr: '<path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm10 0h2v2h-2v-2zm-2-2h2v2h-2v-2zm4 0h4v2h-4v-2zm-4 4h2v4h-2v-4zm4 2h2v2h-2v-2zm2-2h2v2h-2v-2z"/>',
  camera: '<path d="M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2l-1.5-2h-6.6L7.2 5H4zm8 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/>',
  shieldLock: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 5a3 3 0 0 1 3 3v1h1v6H8v-6h1V9a3 3 0 0 1 3-3zm0 2a1 1 0 0 0-1 1v1h2V9a1 1 0 0 0-1-1z"/>',
  gauge: '<path d="M12 3a9 9 0 0 0-9 9c0 2.5 1.02 4.76 2.67 6.39l1.42-1.42A7 7 0 1 1 19 12c0 1.93-.78 3.68-2.05 4.95l1.42 1.42A8.96 8.96 0 0 0 21 12a9 9 0 0 0-9-9zm0 4a1 1 0 0 0-1 1v4.59l3.3 3.3 1.4-1.42-2.7-2.7V8a1 1 0 0 0-1-1z"/>',
  user: '<path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.33 0-8 2.17-8 5v2h16v-2c0-2.83-3.67-5-8-5z"/>',
  list: '<path d="M4 6h16v2H4V6zm0 5h12v2H4v-2zm0 5h16v2H4v-2z"/>',
  link: '<path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 0 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6.1 1h4v-2h-4v2zm5.1-6h-4v2h4a3 3 0 0 1 0 6h-4v2h4a5 5 0 0 0 0-10z"/>',
  fingerprint: '<path d="M12 2a7 7 0 0 0-7 7v1h2V9a5 5 0 0 1 10 0v3c0 2.76-2.24 5-5 5v2c3.87 0 7-3.13 7-7V9a7 7 0 0 0-7-7zm0 4a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V9a3 3 0 0 0-3-3zm0 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V9a1 1 0 0 1 1-1z"/>',
  mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
  hash: '<path d="M10 3L8.5 9H4v2h4l-1 4H3v2h3.5L5 21h2l1.5-4h4L11 21h2l1.5-4H19v-2h-4l1-4h4V9h-3.5L18 3h-2l-1.5 6h-4L12 3h-2zm.5 8h4l-1 4h-4l1-4z"/>',
  key2fa: '<path d="M12.65 10A6 6 0 1 0 7 18a6 6 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
  checkup: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1.2 15.2L6.5 12l1.4-1.4 2.9 2.8 5.3-5.3 1.4 1.4-6.7 6.7z"/>'
};

window.TPD_TOOLS = [
  {
    "id": "password-generator",
    "name": "Password & Token Generator",
    "href": "tools/password-generator.html",
    "category": "Credentials",
    "badge": "100% Local",
    "featured": true,
    "desc": "Generate cryptographic random passwords, memorable passphrases, PINs, or API/Hex tokens with custom exclusions and bulk export.",
    "keywords": "password random memorable pin api token hex base64 entropy generator",
    "icon": "lock"
  },
  {
    "id": "qr-generator",
    "name": "Private QR Code Generator",
    "href": "tools/qr-generator.html",
    "category": "Media & QR",
    "badge": "100% Local",
    "featured": false,
    "desc": "Create custom styled QR codes for URLs, Wi-Fi, vCard, and WhatsApp with logo & frame — export PNG, SVG, or PDF offline.",
    "keywords": "qr code generator wifi vcard whatsapp offline png svg pdf",
    "icon": "qr"
  },
  {
    "id": "photo-metadata-remover",
    "name": "Photo Metadata / EXIF Remover",
    "href": "tools/photo-metadata-remover.html",
    "category": "Media & QR",
    "badge": "Zero Upload",
    "featured": true,
    "desc": "Inspect and strip hidden GPS coordinates, camera EXIF, XMP, and AI prompt metadata from photos directly in your browser.",
    "keywords": "photo exif gps metadata stripper image privacy camera location",
    "icon": "camera"
  },
  {
    "id": "text-encryptor",
    "name": "Local Text & File Encryptor (AES-GCM)",
    "href": "tools/text-encryptor.html",
    "category": "Encryption & Integrity",
    "badge": "AES-256-GCM",
    "featured": true,
    "desc": "Encrypt private notes or any local file using AES-256-GCM with 600,000-iteration PBKDF2-SHA256 — zero server uploads.",
    "keywords": "encrypt decrypt aes gcm cbc file vault cipher pbkdf2 secret message",
    "icon": "shieldLock"
  },
  {
    "id": "password-strength",
    "name": "Password Strength & Entropy Checker",
    "href": "tools/password-strength.html",
    "category": "Credentials",
    "badge": "100% Local",
    "featured": false,
    "desc": "Audit entropy bits, 3 attack-model crack times, leet-speak/date patterns, and NIST compliance completely offline.",
    "keywords": "password strength entropy crack time audit nist pattern checker",
    "icon": "gauge"
  },
  {
    "id": "username-generator",
    "name": "Username Generator",
    "href": "tools/username-generator.html",
    "category": "Web & Tracking",
    "badge": "100% Local",
    "featured": false,
    "desc": "Create distinctive, unlinkable privacy-safe usernames with custom keywords and cryptographic suffixes for any platform.",
    "keywords": "username handle alias identity anonymous generator",
    "icon": "user"
  },
  {
    "id": "passphrase-generator",
    "name": "Passphrase Generator",
    "href": "tools/passphrase-generator.html",
    "category": "Credentials",
    "badge": "100% Local",
    "featured": false,
    "desc": "Build Diceware-style multi-word passphrases that are easy to remember, easy to type, and mathematically hard to crack.",
    "keywords": "passphrase diceware words memorable strong password",
    "icon": "list"
  },
  {
    "id": "url-cleaner",
    "name": "URL Tracking Cleaner & Safety Inspector",
    "href": "tools/url-cleaner.html",
    "category": "Web & Tracking",
    "badge": "100% Local",
    "featured": true,
    "desc": "Strip 120+ trackers, unwrap Google/Facebook/Outlook redirects, shorten Amazon links, and flag suspicious phishing URLs.",
    "keywords": "url link cleaner utm fbclid gclid redirect unwrap phishing punycode amazon",
    "icon": "link"
  },
  {
    "id": "fingerprint-checker",
    "name": "Browser Fingerprint Checker",
    "href": "tools/fingerprint-checker.html",
    "category": "Audit & Checkup",
    "badge": "100% Local",
    "featured": true,
    "desc": "Audit Canvas, WebGL GPU, AudioContext, font probes, timezone, and privacy signals with tailored hardening recommendations.",
    "keywords": "browser fingerprint canvas webgl audio fonts timezone gpc dnt tracking",
    "icon": "fingerprint"
  },
  {
    "id": "email-alias-helper",
    "name": "Email Alias Helper",
    "href": "tools/email-alias-helper.html",
    "category": "Web & Tracking",
    "badge": "100% Local",
    "featured": false,
    "desc": "Generate site-specific +alias addresses and Gmail dot variations to spot which services leak or sell your email.",
    "keywords": "email alias plus addressing gmail dot trick spam tracker",
    "icon": "mail"
  },
  {
    "id": "file-hash-verifier",
    "name": "File & Text Hash Verifier (SHA-256)",
    "href": "tools/file-hash-verifier.html",
    "category": "Encryption & Integrity",
    "badge": "100% Local",
    "featured": false,
    "desc": "Compute SHA-256, SHA-512, and SHA-1 checksums locally and verify downloaded software installers against official hashes.",
    "keywords": "sha256 sha512 sha1 checksum hash verify file integrity download",
    "icon": "hash"
  },
  {
    "id": "totp-authenticator",
    "name": "Local 2FA (TOTP) Generator",
    "href": "tools/totp-authenticator.html",
    "category": "Credentials",
    "badge": "RFC 6238",
    "featured": false,
    "desc": "Generate and verify RFC 6238 6/8-digit 2FA codes locally from any Base32 secret or otpauth URI with a live countdown.",
    "keywords": "2fa totp authenticator otp code secret key base32 mfa",
    "icon": "key2fa"
  },
  {
    "id": "privacy-checkup",
    "name": "Interactive Privacy Checkup",
    "href": "tools/privacy-checkup.html",
    "category": "Audit & Checkup",
    "badge": "100% Local",
    "featured": true,
    "desc": "Run an 18-point digital privacy self-audit across 6 domains to calculate your Privacy Score and personalized action plan.",
    "keywords": "audit score checklist checkup security posture assessment",
    "icon": "checkup"
  }
];

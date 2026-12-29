/**
 * THE PRIVACY DESK — BLOG POSTS (EASY TO EDIT)
 * ============================================================
 * HOW TO ADD A NEW BLOG POST WITH IMAGE & TEXT (DIRECTLY ON GITHUB):
 * 1. Upload your image (JPG, PNG, WebP, or SVG) into the `assets/blog/` folder.
 * 2. Open this file (`posts.js`) and click Edit (pencil icon).
 * 3. Copy the template below and paste it at the TOP of `window.TPD_POSTS` (right after `[`).
 * 4. Fill in `id`, `date` (YYYY-MM-DD), `category`, `tags`, `title`, `image`, `excerpt`, and `content`.
 * 5. Commit! Home ("Latest from the blog"), Blog page, reading time, and Ctrl+K Search update automatically.
 *
 * AVAILABLE CATEGORIES (or type any new category name to auto-create a filter chip):
 * - "Introduction" | "Tool Launch" | "Security" | "Guides" | "Web privacy" | "Basics"
 *
 * CONTENT BLOCKS YOU CAN USE INSIDE `content: [...]`:
 * - Plain paragraph:  "Write a regular paragraph here."
 * - Section heading:  { heading: "Your Subheading" }
 * - Inline image:     { image: "assets/blog/diagram.png", alt: "Image description", caption: "Optional caption" }
 * - Bullet list:      { list: ["First point", "Second point"] }
 * - Highlighted tip:  { tip: "Quick practical privacy tip." }
 */

window.TPD_POSTS = [
  {
    "id": "post-029",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "checkup",
      "audit"
    ],
    "title": "Introducing Interactive Privacy Checkup: benchmark your privacy in 3 minutes",
    "image": "assets/blog/launch-privacy-checkup.svg",
    "imageAlt": "Launch banner for The Privacy Desk Interactive Privacy Checkup tool",
    "imageCaption": "Audit 18 essential habits across 6 privacy domains — stored strictly on your device.",
    "excerpt": "We are launching our Interactive Privacy Checkup — an 18-point self-audit that scores your everyday digital privacy and builds a clear, prioritized action plan.",
    "content": [
      "Knowing where to start with digital privacy is often the hardest step. Our Interactive Privacy Checkup turns complex security advice into 18 plain-language checkboxes across six everyday areas.",
      {
        "heading": "What you can do with it"
      },
      {
        "list": [
          "Evaluate your habits across Accounts, Browser, Phone Permissions, Email, Messaging, and Backups.",
          "See an instant 0–100 Privacy Score gauge alongside your highest-impact next steps.",
          "Download your personalized checklist as a plain .txt report or wipe your local progress in one click."
        ]
      },
      {
        "tip": "Open Interactive Privacy Checkup from the Privacy Tools menu — your answers never leave your browser."
      }
    ]
  },
  {
    "id": "post-028",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "2fa",
      "totp"
    ],
    "title": "Introducing Local 2FA (TOTP) Generator: test and verify codes offline",
    "image": "assets/blog/launch-totp-generator.svg",
    "imageAlt": "Launch banner for The Privacy Desk Local 2FA TOTP Generator tool",
    "imageCaption": "RFC 6238 time-based one-time passwords computed locally in your browser with zero network calls.",
    "excerpt": "Meet our Local 2FA (TOTP) Generator — generate and verify 6- or 8-digit authenticator codes from any Base32 secret or otpauth URI with a live 30-second countdown.",
    "content": [
      "Whether you are verifying a backup 2FA secret, testing a self-hosted service, or learning how authenticator apps work offline, you should never paste a secret key into a cloud website.",
      {
        "heading": "Key features"
      },
      {
        "list": [
          "Supports Base32 secrets and full otpauth:// URIs with SHA-1, SHA-256, and SHA-512.",
          "Displays the live code, 30-second countdown bar, plus previous and next window codes.",
          "Includes an offline 10-code Recovery Backup Sheet generator you can save or print."
        ]
      },
      {
        "tip": "Try the Local 2FA (TOTP) Generator inside our Privacy Tools hub — 100% client-side WebCrypto."
      }
    ]
  },
  {
    "id": "post-027",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "sha256",
      "checksum"
    ],
    "title": "Introducing File & Text Hash Verifier (SHA-256): verify downloads locally",
    "image": "assets/blog/launch-file-hash.svg",
    "imageAlt": "Launch banner for The Privacy Desk File and Text Hash Verifier tool",
    "imageCaption": "Drop any downloaded installer or document to verify its SHA-256, SHA-512, and SHA-1 checksums offline.",
    "excerpt": "We are launching our File & Text Hash Verifier — drag and drop any file to compute cryptographic checksums locally and compare them against official release hashes.",
    "content": [
      "Software projects publish SHA-256 checksums so you can prove a download has not been corrupted or tampered with. Now you can verify any file right inside your browser without using the command line.",
      {
        "heading": "What is included"
      },
      {
        "list": [
          "Computes SHA-256, SHA-512, and SHA-1 hashes for local files or text using WebCrypto.",
          "Instant Match / Mismatch verification banner when you paste an official checksum.",
          "One-click Copy All Checksums and downloadable .txt verification report."
        ]
      },
      {
        "tip": "Your files are hashed strictly in local memory — nothing is ever uploaded to any server."
      }
    ]
  },
  {
    "id": "post-026",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "email",
      "aliases"
    ],
    "title": "Introducing Email Alias Helper: compartmentalize your inbox in seconds",
    "image": "assets/blog/launch-email-alias.svg",
    "imageAlt": "Launch banner for The Privacy Desk Email Alias Helper tool",
    "imageCaption": "Create clean site-specific +aliases and a 10-service starter CSV sheet without exposing your address.",
    "excerpt": "Our Email Alias Helper is now live — generate structured +alias addresses, Gmail dot variations, and a downloadable 10-service alias pack locally.",
    "content": [
      "Giving every website a unique alias lets you filter incoming mail automatically and spot immediately which company leaked or sold your address.",
      {
        "heading": "Key features"
      },
      {
        "list": [
          "Builds clean site-specific +aliases (such as name+shopping@domain.com) in one click.",
          "Generates Gmail dot variations for quick testing and inbox organization.",
          "Includes a 10-Service Starter Pack CSV export covering banking, shopping, travel, and newsletters."
        ]
      },
      {
        "tip": "Pair Email Alias Helper with a dedicated forwarding service like SimpleLogin or Addy.io for full inbox masking."
      }
    ]
  },
  {
    "id": "post-025",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "fingerprint",
      "browser"
    ],
    "title": "Introducing Browser Fingerprint Checker: see what websites see about you",
    "image": "assets/blog/launch-fingerprint-checker.svg",
    "imageAlt": "Launch banner for The Privacy Desk Browser Fingerprint Checker tool",
    "imageCaption": "Audit Canvas, WebGL GPU, AudioContext, system fonts, and privacy headers right in your browser.",
    "excerpt": "We are launching our Browser Fingerprint Checker — inspect the hardware and software signals your browser exposes and get tailored hardening steps locally.",
    "content": [
      "Even when you reject cookies, websites can combine dozens of small browser traits to recognize your device. Our Browser Fingerprint Checker makes those hidden signals visible.",
      {
        "heading": "What it audits"
      },
      {
        "list": [
          "Canvas hash, WebGL GPU renderer, AudioContext signature, and installed system font probes.",
          "Screen resolution, CPU threads, timezone, language, and Global Privacy Control (GPC) status.",
          "Calculates a local protection score with tailored hardening tips and JSON report export."
        ]
      },
      {
        "tip": "Run the checker before and after switching browsers to see how much less trackable your setup becomes."
      }
    ]
  },
  {
    "id": "post-024",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "urls",
      "trackers"
    ],
    "title": "Introducing URL Tracking Cleaner & Safety Inspector: share cleaner links",
    "image": "assets/blog/launch-url-cleaner.svg",
    "imageAlt": "Launch banner for The Privacy Desk URL Tracking Cleaner and Safety Inspector",
    "imageCaption": "Strip 120+ tracking tags, unwrap hidden redirects, and check for phishing red flags offline.",
    "excerpt": "Our URL Tracking Cleaner & Safety Inspector is live — scrub 120+ tracking parameters, unwrap Google/Facebook/Outlook redirects, and inspect suspicious links locally.",
    "content": [
      "Shared links from social feeds, newsletters, and shopping sites are packed with invisible tracking tags. Cleaning them before sharing protects both you and the people you send links to.",
      {
        "heading": "Built-in protections"
      },
      {
        "list": [
          "Strips 120+ tracking parameters including utm_*, fbclid, gclid, igshid, and YouTube si tokens.",
          "Unwraps tracking redirectors (l.facebook.com, google.com/url, Outlook SafeLinks, YouTube redirects).",
          "Flags phishing indicators like Punycode (xn--) lookalike domains, @ spoofing, raw IPs, and plain HTTP."
        ]
      },
      {
        "tip": "Paste multiple URLs at once to clean a whole list and export clean links as a .txt file."
      }
    ]
  },
  {
    "id": "post-023",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "passphrase",
      "diceware"
    ],
    "title": "Introducing Passphrase Generator: strong passwords humans can actually remember",
    "image": "assets/blog/launch-passphrase-generator.svg",
    "imageAlt": "Launch banner for The Privacy Desk Diceware Passphrase Generator tool",
    "imageCaption": "Generate cryptographic multi-word passphrases with custom separators and NATO phonetic readout.",
    "excerpt": "Meet our Diceware-style Passphrase Generator — build memorable, high-entropy multi-word passphrases locally for your master password and device encryption.",
    "content": [
      "Your password manager master password and laptop disk encryption key have to live in your head. Random multi-word passphrases give you massive mathematical strength without impossible symbols.",
      {
        "heading": "Key features"
      },
      {
        "list": [
          "Cryptographically random word selection powered by WebCrypto — never predictable.",
          "Customize word count, separators (hyphen, space, dot, underscore), capitalization, and numbers.",
          "Includes a NATO phonetic readout helper and instant .txt export."
        ]
      },
      {
        "tip": "Use a 5- or 6-word random passphrase for your password manager master key and never reuse it anywhere else."
      }
    ]
  },
  {
    "id": "post-022",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "username",
      "anonymity"
    ],
    "title": "Introducing Username Generator: create unlinkable handles for every site",
    "image": "assets/blog/launch-username-generator.svg",
    "imageAlt": "Launch banner for The Privacy Desk Privacy-Safe Username Generator tool",
    "imageCaption": "Generate fresh, non-identifiable usernames locally so your accounts cannot be tied together.",
    "excerpt": "We are launching our Username Generator — craft distinctive, privacy-safe handles with optional custom keywords and cryptographic suffixes in one click.",
    "content": [
      "Reusing the same handle across forums, gaming, and social apps lets anyone connect your accounts in seconds. Our Username Generator makes compartmentalizing your online identity effortless.",
      {
        "heading": "What you get"
      },
      {
        "list": [
          "Generates clean, natural-sounding handles using random word combinations and numeric suffixes.",
          "Zero personal clues — never embeds your real name, birth year, or location.",
          "Create a fresh batch at once and copy any handle straight into your password manager."
        ]
      },
      {
        "tip": "Save each unique username alongside its unique password in your password manager so you never have to remember it."
      }
    ]
  },
  {
    "id": "post-021",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "passwords",
      "entropy"
    ],
    "title": "Introducing Password Strength & Entropy Checker: audit passwords offline",
    "image": "assets/blog/launch-password-strength.svg",
    "imageAlt": "Launch banner for The Privacy Desk Password Strength and Entropy Checker tool",
    "imageCaption": "Check entropy bits, 3 realistic crack-time scenarios, and weak patterns with zero server contact.",
    "excerpt": "Our Password Strength & Entropy Checker is now live — measure real mathematical entropy, spot predictable patterns, and estimate crack times 100% locally.",
    "content": [
      "Testing your password on a random website can expose it to logs or trackers. Our Password Strength & Entropy Checker runs completely inside your browser so your input never touches the network.",
      {
        "heading": "What it analyzes"
      },
      {
        "list": [
          "Calculates exact entropy bits and character pool diversity in real time.",
          "Estimates crack times across three attack models (online throttled, fast offline GPU, and massive cluster).",
          "Flags common traps like calendar dates, keyboard walks, repeated characters, and leet-speak substitutions."
        ]
      },
      {
        "tip": "Aim for 75+ bits of entropy on important accounts — or switch to a generated 16+ character password."
      }
    ]
  },
  {
    "id": "post-020",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "encryption",
      "aes"
    ],
    "title": "Introducing Local Text & File Encryptor (AES-GCM): zero-knowledge encryption",
    "image": "assets/blog/launch-text-encryptor.svg",
    "imageAlt": "Launch banner for The Privacy Desk Local Text and File Encryptor AES-GCM tool",
    "imageCaption": "Encrypt private notes or entire local files with AES-256-GCM before sharing or backing them up.",
    "excerpt": "We are launching our Local Text & File Encryptor — lock sensitive messages or any file into encrypted .tpdenc format using AES-256-GCM and 600,000-round PBKDF2.",
    "content": [
      "Need to email a sensitive document, back up recovery codes to cloud storage, or send a private note over an untrusted channel? Encrypt it locally first so only someone with the passphrase can unlock it.",
      {
        "heading": "Cryptographic highlights"
      },
      {
        "list": [
          "Authenticated AES-256-GCM encryption via standard browser WebCrypto APIs.",
          "600,000-iteration PBKDF2-SHA256 key derivation with a fresh random salt and IV every time.",
          "Supports both encrypted text blocks (TPD2) and full local file encryption/decryption (.tpdenc)."
        ]
      },
      {
        "tip": "Share the encrypted text/file and the passphrase over two separate channels (for example, email + Signal)."
      }
    ]
  },
  {
    "id": "post-019",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "exif",
      "photos"
    ],
    "title": "Introducing Photo Metadata / EXIF Remover: scrub hidden GPS before sharing",
    "image": "assets/blog/launch-exif-remover.svg",
    "imageAlt": "Launch banner for The Privacy Desk Photo Metadata and EXIF Remover tool",
    "imageCaption": "Inspect hidden camera and GPS tags and download clean, metadata-free copies locally.",
    "excerpt": "Our Photo Metadata / EXIF Remover is live — inspect hidden GPS coordinates, device models, and timestamps inside photos and strip them clean in your browser.",
    "content": [
      "Before emailing a photo, posting on a forum, or sending an image as a document attachment, stripping EXIF metadata ensures you are sharing only the picture — not your home address or camera serial.",
      {
        "heading": "Key features"
      },
      {
        "list": [
          "Displays a clear metadata breakdown with high/medium/clean privacy risk badges.",
          "Strips EXIF, GPS, XMP, and embedded camera tags 100% locally with zero server uploads.",
          "Includes an Anonymous Filename Generator so timestamps like IMG_20261227 don't leak either."
        ]
      },
      {
        "tip": "Drag and drop multiple photos at once to scrub a whole batch cleanly before uploading anywhere."
      }
    ]
  },
  {
    "id": "post-018",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "qr",
      "offline"
    ],
    "title": "Introducing Private QR Code Generator: styled QR codes with zero tracking",
    "image": "assets/blog/launch-qr-generator.svg",
    "imageAlt": "Launch banner for The Privacy Desk Private QR Code Generator tool",
    "imageCaption": "Create permanent, tracker-free QR codes for URLs, Wi-Fi, vCards, and Events completely offline.",
    "excerpt": "Meet our Private QR Code Generator — design custom high-contrast QR codes with optional logos and export PNG, SVG, or PDF without third-party redirect trackers.",
    "content": [
      "Many popular QR websites wrap your URL inside their own tracking shortlink — logging every scan and sometimes expiring your code behind a paywall. Our generator encodes your data directly.",
      {
        "heading": "What you can create"
      },
      {
        "list": [
          "Direct QR codes for Links, Wi-Fi credentials, vCard contacts, WhatsApp, Phone, SMS, and Calendar Events.",
          "One-click high-contrast color presets, custom frames, and optional center logo upload.",
          "Instant offline export as crisp SVG, high-resolution PNG, or print-ready PDF."
        ]
      },
      {
        "tip": "Because static QR codes contain your data directly with no middleman server, they work forever."
      }
    ]
  },
  {
    "id": "post-017",
    "date": "2026-12-29",
    "category": "Tool Launch",
    "tags": [
      "launch",
      "passwords",
      "tokens"
    ],
    "title": "Introducing Password & Token Generator: cryptographic credentials on demand",
    "image": "assets/blog/launch-password-generator.svg",
    "imageAlt": "Launch banner for The Privacy Desk Password and Token Generator tool",
    "imageCaption": "Generate strong passwords, passphrases, non-sequential PINs, and API tokens locally in RAM.",
    "excerpt": "We are launching our flagship Password & Token Generator — build cryptographically random passwords, PINs, and API/Hex tokens with custom exclusions and bulk export.",
    "content": [
      "Strong, unique credentials are the single biggest defense against account takeovers. Our Password & Token Generator uses your browser's built-in cryptographic random engine (`crypto.getRandomValues`) to create unguessable secrets instantaneously.",
      {
        "heading": "Key capabilities"
      },
      {
        "list": [
          "Four dedicated modes: Random Passwords, Memorable Passphrases, Non-Sequential PINs, and API/Hex/Base64URL Tokens.",
          "Custom character exclusion rules for strict websites that disallow certain symbols.",
          "Temporary in-RAM session history (auto-wiped on tab close) plus bulk .txt export."
        ]
      },
      {
        "tip": "Generate a fresh 16–20 character password for every new sign-up and store it in an open-source password manager."
      }
    ]
  },
  {
    "id": "post-016",
    "date": "2026-12-28",
    "category": "Basics",
    "tags": [
      "risks",
      "checkup",
      "habits"
    ],
    "title": "Why hidden everyday privacy blind spots go unnoticed until a leak happens",
    "image": "assets/blog/risk-privacy-blindspots.svg",
    "imageAlt": "Comparison of unaudited privacy habits with hidden gaps versus a guided 6-domain privacy self-audit",
    "imageCaption": "Most digital exposure comes from small default settings left unchecked for years.",
    "excerpt": "Even careful internet users often overlook forgotten app permissions, old cloud backups, or missing 2FA. Here is why periodic privacy checkups prevent silent leaks.",
    "content": [
      "Most privacy breaches do not start with sophisticated spyware. They happen because of quiet, everyday defaults: a phone app granted 'Always Allow' location three years ago, an old email still tied to a reused password, or a browser syncing history to an ad profile.",
      {
        "heading": "Where blind spots hide"
      },
      {
        "list": [
          "Account security: Reused passwords or SMS-only 2FA on primary email and banking.",
          "Device permissions: Apps quietly accessing contacts, microphone, or background location.",
          "Browser & network defaults: Third-party cookies, ad IDs, and unencrypted DNS queries."
        ]
      },
      {
        "heading": "How to close them calmly"
      },
      "Instead of trying to fix everything overnight, run a structured checkup every few months and knock out the top two or three highest-risk items first.",
      {
        "tip": "Use our Interactive Privacy Checkup to audit 18 core habits across 6 domains and see your biggest quick wins."
      }
    ]
  },
  {
    "id": "post-015",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "risks",
      "sha256",
      "downloads"
    ],
    "title": "How tampered downloads slip past users — and how SHA-256 catches them",
    "image": "assets/blog/risk-tampered-downloads.svg",
    "imageAlt": "Comparison showing an unverified installer with a mismatched hash versus a bit-for-bit SHA-256 verified file",
    "imageCaption": "Changing even a single byte inside an installer completely alters its SHA-256 fingerprint.",
    "excerpt": "A compromised download mirror or hijacked link can swap a legitimate app for malware with the exact same filename. Learn how SHA-256 checksums verify integrity.",
    "content": [
      "When you download a privacy tool, operating system image, or password manager installer, the filename looks identical whether the file is genuine or silently modified in transit.",
      {
        "heading": "Why file hashes matter"
      },
      "A cryptographic hash like SHA-256 acts as a unique mathematical fingerprint of a file. If an attacker injects even one line of malicious code into an installer, the resulting SHA-256 hash changes completely and will never match the developer's published checksum.",
      {
        "list": [
          "Always verify high-trust downloads (password managers, wallets, Linux ISOs, encryption tools).",
          "Copy the official SHA-256 checksum directly from the project's HTTPS download page.",
          "Compare the hash locally on your device — never upload private files to an online hash site."
        ]
      },
      {
        "tip": "Drag any file into our local File & Text Hash Verifier to confirm an exact SHA-256 or SHA-512 match in seconds."
      }
    ]
  },
  {
    "id": "post-014",
    "date": "2026-12-28",
    "category": "Web privacy",
    "tags": [
      "risks",
      "fingerprint",
      "tracking"
    ],
    "title": "How websites track your device even when you block cookies",
    "image": "assets/blog/risk-browser-fingerprinting.svg",
    "imageAlt": "Diagram of silent browser fingerprinting via Canvas, GPU, and fonts versus a hardened privacy browser",
    "imageCaption": "Browser fingerprinting combines subtle hardware and software traits into a unique tracking ID.",
    "excerpt": "Clearing cookies and opening Incognito mode no longer stops advanced trackers. Here is how browser fingerprinting identifies your device silently — and how to reduce it.",
    "content": [
      "Many people assume that blocking third-party cookies or browsing in Incognito mode makes them anonymous. In reality, trackers increasingly rely on browser fingerprinting — reading dozens of tiny technical details your browser shares automatically.",
      {
        "heading": "What signals build a fingerprint"
      },
      {
        "list": [
          "Canvas and WebGL graphics rendering differences unique to your GPU and drivers.",
          "AudioContext processing traits, installed system fonts, and screen resolution.",
          "Timezone, CPU thread count, browser language, and missing Global Privacy Control (GPC) headers."
        ]
      },
      "Combined together, these traits often identify a single device out of millions without storing a single cookie.",
      {
        "tip": "Check what your browser currently exposes using our local Browser Fingerprint Checker and follow the tailored hardening tips."
      }
    ]
  },
  {
    "id": "post-013",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "risks",
      "passphrase",
      "passwords"
    ],
    "title": "Why short complex passwords fail humans — and why random passphrases win",
    "image": "assets/blog/risk-complex-vs-passphrase.svg",
    "imageAlt": "Comparison showing a short cryptic password versus a strong memorable Diceware passphrase",
    "imageCaption": "Length beats complexity: five random words are both easier to type and exponentially harder to crack.",
    "excerpt": "Cryptic 8-character passwords like Tr7$kP2! are frustrating to memorize and surprisingly quick for modern hardware to crack. Random passphrases solve both problems.",
    "content": [
      "For decades, websites forced people to invent short passwords packed with uppercase letters, numbers, and symbols. The predictable result? People chose weak patterns like 'P@ssword1!' or wrote them on sticky notes.",
      {
        "heading": "Why length wins the math"
      },
      "Every extra character multiplies the number of guesses an attacker must try. A random five-word Diceware passphrase such as 'timber-orbit-velvet-canyon-plume' is over 30 characters long, effortless to type on a phone, and mathematically resistant to brute-force attacks.",
      {
        "list": [
          "Use random passphrases for passwords you actually have to type: device login, disk encryption, and your password manager.",
          "Always generate words randomly — never pick song lyrics or famous quotes.",
          "Combine 5 or more words for long-term master security."
        ]
      },
      {
        "tip": "Build a cryptographically random multi-word passphrase in seconds with our local Passphrase Generator."
      }
    ]
  },
  {
    "id": "post-012",
    "date": "2026-12-28",
    "category": "Web privacy",
    "tags": [
      "risks",
      "username",
      "doxxing"
    ],
    "title": "How reusing one username links your entire online life together",
    "image": "assets/blog/risk-username-reuse.svg",
    "imageAlt": "Illustration of a single reused username linking nine websites together versus unique unlinkable handles",
    "imageCaption": "A single reused handle lets data brokers and automated search tools connect all your public profiles.",
    "excerpt": "Using the same handle across forums, gaming, and social apps creates an instant public trail. Learn how unique usernames protect you from profiling and doxxing.",
    "content": [
      "Even if you never post your real name on a forum or community site, reusing your favorite handle from Instagram, Reddit, GitHub, or gaming platforms ties all of those accounts into one searchable profile.",
      {
        "heading": "The hidden risk of handle correlation"
      },
      "Free automated OSINT tools can scan hundreds of websites for a single username in under ten seconds. If just one of those accounts contains your city, workplace, or email address, every other anonymous post under that handle becomes linked to your real identity.",
      {
        "list": [
          "Use distinct, unrelated usernames for sensitive communities, shopping, and public social media.",
          "Avoid embedding your birth year, initials, or real name inside handles.",
          "Let your password manager remember each site's unique username alongside its unique password."
        ]
      },
      {
        "tip": "Generate clean, unlinkable handles locally with our Username Generator before signing up anywhere new."
      }
    ]
  },
  {
    "id": "post-011",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "risks",
      "entropy",
      "passwords"
    ],
    "title": "Why 'strong-looking' passwords still fall to modern cracking tools",
    "image": "assets/blog/risk-password-entropy.svg",
    "imageAlt": "Comparison of a predictable leet-speak password versus a high-entropy verified password",
    "imageCaption": "Simple substitutions like @ for a and 0 for o are the very first rules cracking software tries.",
    "excerpt": "Swapping letters for symbols and tacking on the current year satisfies old password rules — but modern GPU cracking rigs guess those patterns in seconds.",
    "content": [
      "A password like 'P@ssw0rd2026!' checks every box on a traditional signup form: uppercase, lowercase, numbers, and symbols. Yet in a real data breach, automated cracking software tests common dictionary words with leet-speak swaps and trailing years almost instantly.",
      {
        "heading": "What actually makes a password strong"
      },
      "True strength comes from unpredictability — measured in bits of entropy — not from tricking a checklist.",
      {
        "list": [
          "Avoid keyboard patterns (qwerty, 123456), names, and calendar years.",
          "Prioritize length (16+ random characters or 5+ random words) over clever symbol swaps.",
          "Never type your real password into an online strength checker that sends requests to a server."
        ]
      },
      {
        "tip": "Audit password entropy and 3 realistic attack-model crack times 100% offline with our Password Strength & Entropy Checker."
      }
    ]
  },
  {
    "id": "post-010",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "risks",
      "encryption",
      "cloud"
    ],
    "title": "Why unencrypted notes and cloud files stay exposed in data breaches",
    "image": "assets/blog/risk-unencrypted-files.svg",
    "imageAlt": "Comparison of plain-text cloud files exposed in breaches versus locally AES-256-GCM encrypted files",
    "imageCaption": "Encrypting sensitive notes and files on your own device protects them even if cloud storage is compromised.",
    "excerpt": "Standard cloud drives and email drafts encrypt data in transit, but providers and attackers who breach an account can still read plain-text files. Local encryption closes that gap.",
    "content": [
      "People routinely store passport scans, tax documents, backup recovery codes, and private notes in regular cloud folders or email drafts. If that account is compromised — or scanned by automated cloud tools — every plain-text file is immediately readable.",
      {
        "heading": "The power of client-side encryption"
      },
      "When you encrypt a note or file locally on your device using AES-256-GCM before uploading or emailing it, the cloud service only ever sees scrambled ciphertext. Without your passphrase, the file is mathematically unreadable.",
      {
        "list": [
          "Encrypt sensitive documents and recovery sheets locally before uploading to shared cloud storage.",
          "Use a strong passphrase that is never stored right next to the encrypted file.",
          "Keep an offline backup of critical keys so you never lock yourself out."
        ]
      },
      {
        "tip": "Lock private notes or any file into encrypted .tpdenc format directly in your browser using our Local Text & File Encryptor."
      }
    ]
  },
  {
    "id": "post-009",
    "date": "2026-12-28",
    "category": "Web privacy",
    "tags": [
      "risks",
      "qr",
      "tracking"
    ],
    "title": "Hidden risks of online QR generators: scan tracking and dynamic redirects",
    "image": "assets/blog/risk-qr-tracking.svg",
    "imageAlt": "Comparison showing a tracked dynamic QR redirect versus a direct static offline QR code",
    "imageCaption": "Dynamic QR services route every scan through their servers — logging users and risking broken links.",
    "excerpt": "Many free QR code websites silently wrap your link inside a tracking redirect that logs every scan and can later expire or hijack your destination.",
    "content": [
      "QR codes look harmless, but how a QR code is generated makes a huge difference for privacy and safety. Many commercial 'free QR generators' do not encode your actual link — instead, they encode a short tracking URL owned by their company.",
      {
        "heading": "Why tracked dynamic QR codes are risky"
      },
      {
        "list": [
          "Every person who scans your flyer, menu, or business card has their IP address, device type, and scan time logged.",
          "If the provider cancels your free trial, your printed QR codes suddenly stop working.",
          "If a dynamic QR account is compromised, attackers can swap the destination to a phishing page (quishing)."
        ]
      },
      "Static QR codes generated offline encode your exact link, Wi-Fi login, or contact card directly into the squares — zero middlemen, zero tracking, and zero expiration.",
      {
        "tip": "Create permanent, tracker-free QR codes offline with our Private QR Code Generator."
      }
    ]
  },
  {
    "id": "post-008",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "risks",
      "passwords",
      "breaches"
    ],
    "title": "Why reused passwords and weak tokens are still the #1 cause of account takeovers",
    "image": "assets/blog/risk-weak-passwords.svg",
    "imageAlt": "Comparison of a reused password exposed across 14 sites versus a unique WebCrypto random password",
    "imageCaption": "When one small website gets breached, attackers automatically test your leaked password everywhere else.",
    "excerpt": "You do not need to be personally targeted to lose an account. Automated credential-stuffing bots test leaked passwords from minor breaches across banking, email, and social sites.",
    "content": [
      "Every year, billions of usernames and passwords leak from breached forums, shopping stores, and newsletters. Attackers feed those lists into automated bots that test the same email-and-password pairs across major banks, email providers, and cloud accounts within minutes.",
      {
        "heading": "Breaking the domino effect"
      },
      "When every account has its own cryptographically random password — and every API or developer secret uses a properly random token — a breach on one minor site stays isolated and cannot touch your important accounts.",
      {
        "list": [
          "Never reuse a password across two different websites, even with a number changed at the end.",
          "Use cryptographically random 16–20 character passwords and non-sequential PINs.",
          "Store unique credentials in an open-source password manager like Bitwarden or KeePassXC."
        ]
      },
      {
        "tip": "Generate unique passwords, PINs, and API tokens locally with our Password & Token Generator."
      }
    ]
  },
  {
    "id": "post-007",
    "date": "2026-12-27",
    "category": "Introduction",
    "tags": [
      "privacy",
      "rights",
      "introduction"
    ],
    "title": "Welcome to The Privacy Desk: why digital privacy belongs to everyone",
    "image": "assets/blog/why-privacy-matters.svg",
    "imageAlt": "Minimalist shield emblem representing digital privacy as a human right: autonomy, dignity, and user control",
    "imageCaption": "Privacy is a fundamental human right — not a technical specialty reserved for experts.",
    "excerpt": "Digital privacy is not about having something to hide. It is about autonomy, dignity, and having a say in how your personal information is collected and used.",
    "content": [
      "Every day, ordinary internet users are asked to hand over location history, browsing habits, contact lists, and private conversations simply to communicate, learn, or work online. Over time, that trade has been normalized — even though it does not have to be.",
      {
        "heading": "What privacy actually means"
      },
      "Privacy is the freedom to think, read, connect, and make choices without constant surveillance or profiling. Just as we lock our front doors and draw curtains at home without being accused of wrongdoing, protecting our digital lives is a healthy, everyday habit.",
      {
        "list": [
          "Learn clearly: Straightforward, jargon-free articles and guides anyone can follow.",
          "Switch gradually: Vetted, privacy-respecting alternatives to everyday apps.",
          "Protect locally: Free browser-based tools that run 100% on your device with zero uploads."
        ]
      },
      {
        "tip": "New here? Start with our Interactive Privacy Checkup to benchmark your setup in under three minutes."
      }
    ]
  },
  {
    "id": "post-006",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "2fa",
      "totp",
      "accounts"
    ],
    "title": "Why authenticator apps beat SMS for two-factor security",
    "image": "assets/blog/totp-2fa-guide.svg",
    "imageAlt": "Comparison showing SMS codes exposed to SIM-swap risk versus offline 30-second TOTP authenticator codes",
    "imageCaption": "App-based TOTP codes are generated locally on your device every 30 seconds — no cell network required.",
    "excerpt": "SMS login codes are better than nothing, but they rely on carrier networks and phone numbers. Switching to an offline authenticator app closes the SIM-swap gap in minutes.",
    "content": [
      "Two-factor authentication (2FA) adds a second lock to your accounts so a stolen password alone is not enough to break in. However, not all second factors offer the same level of protection.",
      {
        "heading": "The hidden weakness of SMS codes"
      },
      "When a website texts you a 6-digit login code, that message travels over telecom networks that were never built for modern security. Attackers can hijack a phone number through SIM-swapping or social-engineering a mobile carrier, intercepting your login codes without ever touching your phone.",
      {
        "image": "assets/blog/totp-flow.svg",
        "alt": "Diagram showing how a shared secret key plus the current 30-second UTC window generates a 6-digit TOTP code offline",
        "caption": "How offline TOTP works: your device combines a stored secret key with the current time to calculate a one-time code."
      },
      {
        "heading": "How to switch in under five minutes"
      },
      {
        "list": [
          "Install an open-source authenticator app such as Aegis (Android), Ente Auth (cross-platform), or KeePassXC (desktop).",
          "Start with your three highest-value accounts: primary email, password manager, and banking.",
          "Save your recovery backup codes offline (printed or in an encrypted vault) before turning off SMS 2FA."
        ]
      },
      {
        "tip": "You can test or verify any Base32 TOTP secret 100% locally using our 2FA / TOTP Authenticator tool."
      }
    ]
  },
  {
    "id": "post-005",
    "date": "2026-12-28",
    "category": "Guides",
    "tags": [
      "aliases",
      "email",
      "tracking"
    ],
    "title": "Why one email address for everything is a privacy risk",
    "image": "assets/blog/email-aliases.svg",
    "imageAlt": "Diagram of separate email aliases forwarding through a privacy shield to one hidden primary inbox",
    "imageCaption": "Unique email aliases isolate every website sign-up so your real inbox stays private.",
    "excerpt": "Your primary email acts like a universal tracking ID across data brokers and breached databases. Here is how email aliases break that chain.",
    "content": [
      "Most people use a single email address for banking, social media, newsletters, shopping, and free trials. Whenever any one of those websites suffers a data breach or sells its marketing list, your real inbox becomes a permanent identifier linking your accounts together.",
      {
        "heading": "How email aliases protect you"
      },
      "An email alias forwards messages to your real inbox without exposing your real address. If a shopping site starts spamming you or gets compromised, you immediately know who leaked your data and can turn that single alias off.",
      {
        "list": [
          "Use +aliases (like you+shopping@domain.com) for quick inbox filtering with our Email Alias Helper.",
          "Use dedicated forwarding services like SimpleLogin, Addy.io, or Proton Pass for true address masking.",
          "Keep your primary email strictly for banking, government services, and trusted family contacts."
        ]
      },
      {
        "tip": "Try our local Email Alias Helper tool to generate clean site-specific aliases in seconds."
      }
    ]
  },
  {
    "id": "post-004",
    "date": "2026-12-28",
    "category": "Security",
    "tags": [
      "exif",
      "photos",
      "metadata"
    ],
    "title": "Hidden GPS inside your photos: what EXIF metadata reveals",
    "image": "assets/blog/photo-exif-gps.svg",
    "imageAlt": "Illustration of a digital photo with hidden GPS coordinates, camera model, and timestamp EXIF tags being removed locally",
    "imageCaption": "Every raw smartphone photo can carry exact GPS coordinates, lens info, and timestamps inside its file header.",
    "excerpt": "Every smartphone photo can silently embed your exact GPS coordinates, camera model, and timestamp. Learn how to inspect and strip it before sharing.",
    "content": [
      "When you snap a photo on your phone or DSLR, the image file stores far more than pixels. Hidden Exchangeable Image File Format (EXIF) headers often record the exact latitude and longitude of your home, your phone model, lens serial number, and editing software.",
      {
        "heading": "When social apps don't strip metadata"
      },
      "While some major social platforms strip EXIF on upload, messaging apps when sending files as 'Documents', email attachments, forums, and cloud links frequently preserve every byte of hidden metadata.",
      {
        "list": [
          "Disable Location permissions for your Camera app unless you genuinely need geotagged albums.",
          "Run sensitive photos through a browser-local EXIF remover before emailing or posting them.",
          "Never upload private photos to online cloud metadata strippers — strip them locally on your device."
        ]
      },
      {
        "tip": "Use our 100% browser-local Photo Metadata / EXIF Remover to inspect and scrub photos with zero uploads."
      }
    ]
  },
  {
    "id": "post-003",
    "date": "2026-12-28",
    "category": "Web privacy",
    "tags": [
      "urls",
      "trackers",
      "links"
    ],
    "title": "How link trackers follow you across every click",
    "image": "assets/blog/url-tracking-clean.svg",
    "imageAlt": "Illustration showing tracking parameters like utm_source, fbclid, and si stripped from a URL to create a clean private link",
    "imageCaption": "Everything after the question mark in a shared link is often a tracking tag — not part of the page itself.",
    "excerpt": "Those long strings of utm_, fbclid, and si parameters on shared links do more than measure traffic — they tie your social graph together across platforms.",
    "content": [
      "Next time you copy a link from a social feed, newsletter, or video app, look closely at the end of the address. Parameters like fbclid, gclid, igshid, and si act as unique breadcrumbs identifying who shared the link and where you clicked it.",
      {
        "heading": "Why cleaning links matters before you share"
      },
      "Even if you use a privacy-focused browser, pasting an uncleaned URL into a group chat or public post can reveal which account generated that share token and let platforms map relationships between people who never connected on their network.",
      {
        "list": [
          "Strip tracking parameters before sharing links in messaging apps, emails, or social posts.",
          "Watch out for redirect wrappers (like google.com/url or l.facebook.com) that log your destination before forwarding you.",
          "Use browsers with built-in query-parameter stripping such as Brave, Firefox (Strict mode), or LibreWolf."
        ]
      },
      {
        "tip": "Paste any messy link into our local URL Tracking Cleaner to strip 120+ trackers and unwrap hidden redirects."
      }
    ]
  },
  {
    "id": "post-002",
    "date": "2026-12-27",
    "category": "Basics",
    "tags": [
      "privacy",
      "passwords",
      "starter"
    ],
    "title": "Building a calm, private digital setup in 15 minutes",
    "image": "assets/blog/privacy-basics.svg",
    "imageAlt": "Four pillars of everyday digital privacy: unique passwords, app-based 2FA, private browser and search, and email aliases",
    "imageCaption": "Strong everyday privacy comes from four simple habits — not extreme complexity.",
    "excerpt": "Digital privacy does not require disappearing off the grid. Four practical, low-effort changes eliminate most everyday tracking and account risks.",
    "content": [
      "Many people put off improving their online privacy because it feels overwhelming. In reality, a handful of high-impact defaults do the heavy lifting without slowing down your daily routine.",
      {
        "heading": "Four habits that cover 80% of everyday risk"
      },
      {
        "list": [
          "Move reused passwords into an open-source password manager like Bitwarden or KeePassXC.",
          "Turn on app-based two-factor authentication (2FA) for your email and financial accounts.",
          "Switch to a privacy-respecting browser and search engine to cut passive ad-network profiling.",
          "Use email aliases for new sign-ups and review which phone apps truly need your location or contacts."
        ]
      },
      "Privacy is about having a say in how information about you is collected, used, and shared. Start with one small step today and build from there at your own pace.",
      {
        "tip": "Run our Interactive Privacy Checkup to benchmark your current setup and get a prioritized checklist."
      }
    ]
  },
{
    "id": "post-001",
    "date": "2026-12-27",
    "category": "Introduction",
    tags: ["launch", "privacy", "introduction"],
    title: "Launching The Privacy Desk: Privacy Made Simple",
    image: "assets/blog/welcome_to_the_privacy_desk.svg",
    imageAlt: "Welcome to The Privacy Desk — Your Data, Your Rights. You Deserve Privacy.",
    imageCaption: "Independent, zero-tracking privacy education and browser-local tools.",
    excerpt: "We are excited to launch The Privacy Desk — a calm, tracker-free space for clear privacy education, vetted app alternatives, and free browser-local tools.",
    content: [
      "Today, we are officially launching The Privacy Desk (theprivacydesk.online) with one simple goal: making digital privacy easy to understand and practical for everyone.",
      { heading: "What we do" },
      "Online privacy should not require a technical background. Here, we share plain-language articles, curated privacy-friendly alternatives to everyday apps, and step-by-step guides to help you take control of your personal data.",
      { heading: "Free tools that run on your device" },
      {
        list: [
          "Password, Passphrase, Username, and 2FA (TOTP) generators",
          "Photo Metadata / EXIF Remover and Private QR Code Generator",
          "AES-256-GCM Text & File Encryptor and SHA-256 File Hash Verifier",
          "URL Tracking Cleaner, Email Alias Helper, Browser Fingerprint Checker, and Privacy Checkup"
        ]
      },
      { tip: "Every tool runs 100% locally inside your browser — zero uploads, zero cookies, and zero tracking." }
    ]
  }
];

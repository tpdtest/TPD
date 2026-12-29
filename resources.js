/**
 * THE PRIVACY DESK — RESOURCES DATA
 * ============================================================
 * How to add a NEW Product / Resource (directly on GitHub):
 * 1. Open this file (resources.js) and find the category you want.
 * 2. Copy the template below and paste it inside that category's `items: [ ... ]`.
 * 3. For `icon`, use any key from `brand-icons.js` (e.g. "proton-mail", "firefox", "signal"),
 *    OR set `iconUrl: "assets/my-icon.svg"` for a custom image, OR leave blank for a monogram.
 *
 * Product Template:
 * {
 *   name: "App Name",
 *   icon: "proton-mail",        // key in brand-icons.js (optional)
 *   iconUrl: "",                // optional custom SVG/PNG path
 *   replaces: "Big Tech App",
 *   url: "https://example.com/",
 *   level: "Beginner",          // Beginner | Intermediate | Advanced
 *   tag: "Open Source",
 *   jurisdiction: "Switzerland",
 *   platforms: ["Web", "iOS", "Android", "Desktop"],
 *   openSource: true,
 *   freeTier: true,
 *   desc: "Short, honest description of why this tool protects privacy."
 * },
 */

window.TPD_RESOURCES = {
  categories: [
    {
      id: "email",
      name: "Email Providers",
      replaces: "Gmail, Yahoo Mail, Outlook",
      icon: "mail",
      items: [
        {
          name: "Proton Mail",
          icon: "proton-mail",
          replaces: "Gmail",
          url: "https://proton.me/mail",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Swiss-based, end-to-end encrypted email with a clean interface, zero-access inbox encryption, and a generous free plan."
        },
        {
          name: "Tuta",
          icon: "tuta",
          replaces: "Gmail",
          url: "https://tuta.com/",
          level: "Beginner",
          tag: "Quantum-Safe",
          jurisdiction: "Germany",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "German encrypted email and calendar that encrypts subject lines, contacts, and inbox metadata using post-quantum cryptography."
        },
        {
          name: "Fastmail",
          icon: "fastmail",
          replaces: "Outlook",
          url: "https://www.fastmail.com/",
          level: "Beginner",
          tag: "Paid · Ad-Free",
          jurisdiction: "Australia",
          platforms: ["Web", "iOS", "Android"],
          openSource: false,
          freeTier: false,
          desc: "Fast, reliable, ad-free email with masked email aliases, custom domains, and strict no-profiling privacy commitments."
        },
        {
          name: "Mailbox.org",
          icon: "mailbox",
          replaces: "Gmail",
          url: "https://mailbox.org/",
          level: "Intermediate",
          tag: "PGP Ready",
          jurisdiction: "Germany",
          platforms: ["Web", "IMAP/SMTP"],
          openSource: false,
          freeTier: false,
          desc: "Privacy-first German email suite with built-in PGP encryption, encrypted cloud drive, calendar, and anonymous payment options."
        }
      ]
    },
    {
      id: "aliasing",
      name: "Email Aliasing & Identity",
      replaces: "Exposing Your Real Email Everywhere",
      icon: "alias",
      items: [
        {
          name: "SimpleLogin",
          icon: "simplelogin",
          replaces: "Real Email Sign-ups",
          url: "https://simplelogin.io/",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Extension"],
          openSource: true,
          freeTier: true,
          desc: "Create unique hide-my-email aliases for every website so you can reply privately and disable any alias if it gets leaked."
        },
        {
          name: "Addy.io",
          icon: "addy",
          replaces: "Real Email Sign-ups",
          url: "https://addy.io/",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "UK",
          platforms: ["Web", "iOS", "Android", "Extension"],
          openSource: true,
          freeTier: true,
          desc: "Lightweight, open-source anonymous email forwarding with PGP encryption support and unlimited standard aliases."
        },
        {
          name: "Proton Pass Aliases",
          icon: "proton-pass",
          replaces: "Real Email Sign-ups",
          url: "https://proton.me/pass",
          level: "Beginner",
          tag: "Built-in Vault",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Extension"],
          openSource: true,
          freeTier: true,
          desc: "Generate instant hide-my-email aliases directly inside your password manager whenever you register on a new site."
        }
      ]
    },
    {
      id: "browsers",
      name: "Web Browsers",
      replaces: "Google Chrome, Microsoft Edge",
      icon: "globe",
      items: [
        {
          name: "Firefox",
          icon: "firefox",
          replaces: "Chrome",
          url: "https://www.mozilla.org/firefox/",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "USA (Nonprofit)",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: true,
          freeTier: true,
          desc: "Independent Gecko-engine browser with Total Cookie Protection, Enhanced Tracking Protection, and full uBlock Origin support."
        },
        {
          name: "Brave",
          icon: "brave",
          replaces: "Chrome",
          url: "https://brave.com/",
          level: "Beginner",
          tag: "Built-in Blocker",
          jurisdiction: "USA",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: true,
          freeTier: true,
          desc: "Chromium-based browser that blocks ads, trackers, and browser fingerprinting out of the box with zero extension setup."
        },
        {
          name: "LibreWolf",
          icon: "librewolf",
          replaces: "Chrome",
          url: "https://librewolf.net/",
          level: "Intermediate",
          tag: "Hardened Firefox",
          jurisdiction: "Community",
          platforms: ["Windows", "macOS", "Linux"],
          openSource: true,
          freeTier: true,
          desc: "A privacy-hardened fork of Firefox with zero telemetry, built-in uBlock Origin, and strict fingerprinting resistance."
        },
        {
          name: "Mullvad Browser",
          icon: "mullvad",
          replaces: "Chrome",
          url: "https://mullvad.net/en/browser",
          level: "Intermediate",
          tag: "Anti-Fingerprint",
          jurisdiction: "Sweden",
          platforms: ["Windows", "macOS", "Linux"],
          openSource: true,
          freeTier: true,
          desc: "Built with the Tor Project to minimize tracking and make every user share an identical browser fingerprint online."
        },
        {
          name: "Tor Browser",
          icon: "tor",
          replaces: "Incognito Mode",
          url: "https://www.torproject.org/",
          level: "Advanced",
          tag: "Maximum Anonymity",
          jurisdiction: "USA (Nonprofit)",
          platforms: ["Desktop", "Android"],
          openSource: true,
          freeTier: true,
          desc: "Routes your traffic through three encrypted volunteer relays for high-risk browsing, whistleblowing, and censorship bypass."
        }
      ]
    },
    {
      id: "search",
      name: "Search Engines",
      replaces: "Google Search, Bing",
      icon: "search",
      items: [
        {
          name: "DuckDuckGo",
          icon: "duckduckgo",
          replaces: "Google Search",
          url: "https://duckduckgo.com/",
          level: "Beginner",
          tag: "No Tracking",
          jurisdiction: "USA",
          platforms: ["Web", "iOS", "Android"],
          openSource: false,
          freeTier: true,
          desc: "Private everyday search that never stores search history, tracks your IP, or builds an advertising profile around you."
        },
        {
          name: "Startpage",
          icon: "startpage",
          replaces: "Google Search",
          url: "https://www.startpage.com/",
          level: "Beginner",
          tag: "Anonymous View",
          jurisdiction: "Netherlands",
          platforms: ["Web"],
          openSource: false,
          freeTier: true,
          desc: "Delivers Google search quality without logging your IP address, cookies, or queries — includes Anonymous View proxy."
        },
        {
          name: "Brave Search",
          icon: "brave-search",
          replaces: "Google Search",
          url: "https://search.brave.com/",
          level: "Beginner",
          tag: "Independent Index",
          jurisdiction: "USA",
          platforms: ["Web"],
          openSource: false,
          freeTier: true,
          desc: "Fast, private search powered by its own independent web index with zero behavioral tracking or personalized filter bubbles."
        },
        {
          name: "Kagi",
          icon: "kagi",
          replaces: "Google Search",
          url: "https://kagi.com/",
          level: "Intermediate",
          tag: "Ad-Free Paid",
          jurisdiction: "USA",
          platforms: ["Web"],
          openSource: false,
          freeTier: false,
          desc: "Subscription-funded private search with zero ads, customizable domain rankings, and lightning-fast clean results."
        }
      ]
    },
    {
      id: "messaging",
      name: "Private Messaging",
      replaces: "Messenger, SMS, Telegram DM",
      icon: "chat",
      items: [
        {
          name: "Signal",
          icon: "signal",
          replaces: "WhatsApp / SMS",
          url: "https://signal.org/",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "USA (Nonprofit)",
          platforms: ["iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Gold-standard end-to-end encrypted messaging and calls run by a nonprofit with username privacy and minimal metadata."
        },
        {
          name: "Element (Matrix)",
          icon: "element",
          replaces: "Slack / Discord",
          url: "https://element.io/",
          level: "Intermediate",
          tag: "Decentralized",
          jurisdiction: "UK",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Encrypted team and community chat built on the open federated Matrix protocol — self-hostable for full ownership."
        },
        {
          name: "Session",
          icon: "session",
          replaces: "WhatsApp",
          url: "https://getsession.org/",
          level: "Intermediate",
          tag: "No Phone Needed",
          jurisdiction: "Switzerland",
          platforms: ["iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Onion-routed encrypted messenger that requires no phone number or email address to create an account."
        },
        {
          name: "SimpleX Chat",
          icon: "simplex",
          replaces: "Telegram",
          url: "https://simplex.chat/",
          level: "Advanced",
          tag: "Zero Identifiers",
          jurisdiction: "UK",
          platforms: ["iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Private messaging without even random user IDs, preventing social-graph metadata analysis across servers."
        }
      ]
    },
    {
      id: "passwords",
      name: "Password Managers & 2FA",
      replaces: "Browser Autofill, SMS Codes",
      icon: "key",
      items: [
        {
          name: "Bitwarden",
          icon: "bitwarden",
          replaces: "Chrome Passwords",
          url: "https://bitwarden.com/",
          level: "Beginner",
          tag: "Audited · Open Source",
          jurisdiction: "USA",
          platforms: ["Web", "iOS", "Android", "Desktop", "Extension"],
          openSource: true,
          freeTier: true,
          desc: "Independently audited, cross-platform password manager with unlimited free device sync and full passkey support."
        },
        {
          name: "Proton Pass",
          icon: "proton-pass",
          replaces: "Chrome Passwords",
          url: "https://proton.me/pass",
          level: "Beginner",
          tag: "Built-in Aliases",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Desktop", "Extension"],
          openSource: true,
          freeTier: true,
          desc: "End-to-end encrypted password vault with built-in hide-my-email aliases and integrated 2FA authenticator."
        },
        {
          name: "KeePassXC",
          icon: "keepassxc",
          replaces: "Cloud Vaults",
          url: "https://keepassxc.org/",
          level: "Intermediate",
          tag: "100% Offline",
          jurisdiction: "Community",
          platforms: ["Windows", "macOS", "Linux"],
          openSource: true,
          freeTier: true,
          desc: "Local-only encrypted password database stored on your own device with zero cloud dependency and hardware key support."
        },
        {
          name: "Ente Auth",
          icon: "ente",
          replaces: "Google Authenticator",
          url: "https://ente.io/auth/",
          level: "Beginner",
          tag: "Open Source 2FA",
          jurisdiction: "USA",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "End-to-end encrypted 2FA authenticator app with secure cloud backup and offline export across phone and desktop."
        },
        {
          name: "Aegis Authenticator",
          icon: "aegis",
          replaces: "Google Authenticator",
          url: "https://getaegis.app/",
          level: "Beginner",
          tag: "Android Offline 2FA",
          jurisdiction: "Netherlands",
          platforms: ["Android"],
          openSource: true,
          freeTier: true,
          desc: "Free, open-source, offline-first 2FA app for Android with encrypted local backups and biometric lock."
        }
      ]
    },
    {
      id: "vpn",
      name: "VPN Services",
      replaces: "Free Logging VPNs",
      icon: "shield",
      items: [
        {
          name: "Mullvad VPN",
          icon: "mullvad",
          replaces: "Free VPNs",
          url: "https://mullvad.net/",
          level: "Beginner",
          tag: "No Email Needed",
          jurisdiction: "Sweden",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: true,
          freeTier: false,
          desc: "Account-number-only VPN with independent audits, WireGuard speed, quantum-resistant tunnels, and strict no-logs policy."
        },
        {
          name: "Proton VPN",
          icon: "proton-vpn",
          replaces: "Free VPNs",
          url: "https://protonvpn.com/",
          level: "Beginner",
          tag: "Safe Free Tier",
          jurisdiction: "Switzerland",
          platforms: ["Desktop", "iOS", "Android", "Linux"],
          openSource: true,
          freeTier: true,
          desc: "Swiss open-source VPN with an audited no-logs free tier funded by paying subscribers — never ads or data brokers."
        },
        {
          name: "IVPN",
          icon: "ivpn",
          replaces: "Free VPNs",
          url: "https://www.ivpn.net/",
          level: "Intermediate",
          tag: "Audited · Open Source",
          jurisdiction: "Gibraltar",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: true,
          freeTier: false,
          desc: "Transparent, annually audited VPN with multi-hop routing, anonymous signup, and built-in AntiTracker DNS."
        }
      ]
    },
    {
      id: "cloud",
      name: "Cloud Storage, Photos & Notes",
      replaces: "Google Drive, Google Photos, Google Keep",
      icon: "cloud",
      items: [
        {
          name: "Proton Drive",
          icon: "proton-drive",
          replaces: "Google Drive",
          url: "https://proton.me/drive",
          level: "Beginner",
          tag: "Zero-Knowledge",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "End-to-end encrypted cloud storage, docs, and photo backup where not even the provider can inspect your files."
        },
        {
          name: "Ente Photos",
          icon: "ente",
          replaces: "Google Photos",
          url: "https://ente.io/",
          level: "Beginner",
          tag: "Encrypted Photos",
          jurisdiction: "USA",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: false,
          desc: "End-to-end encrypted photo backup with on-device AI search and private shared albums — audited and open source."
        },
        {
          name: "Filen",
          icon: "filen",
          replaces: "Google Drive",
          url: "https://filen.io/",
          level: "Beginner",
          tag: "Open Source",
          jurisdiction: "Germany",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Zero-knowledge encrypted cloud drive hosted in Germany with clean desktop sync and 10 GB free encrypted storage."
        },
        {
          name: "Cryptomator",
          icon: "cryptomator",
          replaces: "Unencrypted Cloud",
          url: "https://cryptomator.org/",
          level: "Intermediate",
          tag: "Encrypt Any Cloud",
          jurisdiction: "Germany",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: true,
          freeTier: true,
          desc: "Encrypts your files locally before uploading them to Google Drive, OneDrive, or Dropbox so cloud hosts only see ciphertext."
        },
        {
          name: "Standard Notes",
          icon: "standard-notes",
          replaces: "Google Keep",
          url: "https://standardnotes.com/",
          level: "Beginner",
          tag: "Encrypted Notes",
          jurisdiction: "Switzerland",
          platforms: ["Web", "iOS", "Android", "Desktop"],
          openSource: true,
          freeTier: true,
          desc: "Audited, end-to-end encrypted notes app built for longevity and private everyday writing across all devices."
        },
        {
          name: "Obsidian",
          icon: "obsidian",
          replaces: "Notion",
          url: "https://obsidian.md/",
          level: "Intermediate",
          tag: "Local Markdown",
          jurisdiction: "Canada",
          platforms: ["Desktop", "iOS", "Android"],
          openSource: false,
          freeTier: true,
          desc: "Stores all notes as plain local Markdown files on your own device so you always own and control your knowledge base."
        }
      ]
    },
    {
      id: "dns",
      name: "Private DNS & Ad Blockers",
      replaces: "Default ISP DNS",
      icon: "lock",
      items: [
        {
          name: "uBlock Origin",
          icon: "ublock",
          replaces: "AdBlock Plus",
          url: "https://ublockorigin.com/",
          level: "Beginner",
          tag: "Essential Extension",
          jurisdiction: "Community",
          platforms: ["Firefox", "LibreWolf", "Edge"],
          openSource: true,
          freeTier: true,
          desc: "Lightweight, open-source content blocker that stops ads, trackers, crypto-miners, and malicious scripts."
        },
        {
          name: "Quad9",
          icon: "quad9",
          replaces: "ISP DNS",
          url: "https://www.quad9.net/",
          level: "Beginner",
          tag: "Free Nonprofit",
          jurisdiction: "Switzerland",
          platforms: ["DNS (9.9.9.9)", "DoH / DoT"],
          openSource: true,
          freeTier: true,
          desc: "Swiss nonprofit DNS resolver (9.9.9.9) that blocks phishing and malware domains without logging your IP address."
        },
        {
          name: "NextDNS",
          icon: "nextdns",
          replaces: "ISP DNS",
          url: "https://nextdns.io/",
          level: "Intermediate",
          tag: "Customizable Firewall",
          jurisdiction: "USA",
          platforms: ["iOS", "Android", "Desktop", "Router"],
          openSource: false,
          freeTier: true,
          desc: "Device-wide DNS firewall that blocks trackers, ads, and smart-device telemetry across phones, laptops, and routers."
        },
        {
          name: "Mullvad DNS",
          icon: "mullvad",
          replaces: "ISP DNS",
          url: "https://mullvad.net/en/help/dns-over-https-and-dns-over-tls",
          level: "Beginner",
          tag: "No Account",
          jurisdiction: "Sweden",
          platforms: ["DoH / DoT", "iOS", "Android"],
          openSource: true,
          freeTier: true,
          desc: "Free encrypted DNS-over-HTTPS/TLS with optional ad, tracker, social media, and malware blocklists — no account needed."
        }
      ]
    },
    {
      id: "productivity",
      name: "Maps, Office & Media",
      replaces: "Google Maps, Google Docs, MS Office, YouTube App",
      icon: "globe",
      items: [
        {
          name: "Organic Maps",
          icon: "organic-maps",
          replaces: "Google Maps",
          url: "https://organicmaps.app/",
          level: "Beginner",
          tag: "100% Offline",
          openSource: true,
          freeTier: true,
          jurisdiction: "Estonia",
          desc: "Fast, open-source offline maps for driving, walking, and travel with zero tracking or location history."
        },
        {
          name: "CryptPad",
          icon: "cryptpad",
          replaces: "Google Docs",
          url: "https://cryptpad.fr/",
          level: "Beginner",
          tag: "Zero-Knowledge",
          openSource: true,
          freeTier: true,
          jurisdiction: "France",
          desc: "Real-time collaborative documents, spreadsheets, and forms encrypted end to end inside your browser."
        },
        {
          name: "LibreOffice",
          icon: "libreoffice",
          replaces: "Microsoft Office",
          url: "https://www.libreoffice.org/",
          level: "Beginner",
          tag: "Offline Suite",
          openSource: true,
          freeTier: true,
          jurisdiction: "Germany",
          desc: "Full-featured open-source desktop office suite with zero cloud lock-in, telemetry, or subscription fees."
        },
        {
          name: "FreeTube",
          icon: "freetube",
          replaces: "YouTube App",
          url: "https://freetubeapp.io/",
          level: "Intermediate",
          tag: "No Google Login",
          openSource: true,
          freeTier: true,
          jurisdiction: "Open Source",
          desc: "Open-source desktop YouTube client that stores subscriptions locally without ads or Google profiling."
        }
      ]
    }
  ],

  myths: [
    {
      myth: "“Incognito Mode keeps me anonymous online.”",
      fact: "Private/Incognito windows only stop your browser from saving local history. Your ISP, employer, Wi-Fi owner, and websites can still see your IP address and activity."
    },
    {
      myth: "“I have nothing to hide, so privacy doesn't matter.”",
      fact: "Privacy isn't about hiding wrongdoing — it's about protecting your finances, safety, identity, and personal choices from data breaches, scammers, and algorithmic profiling."
    },
    {
      myth: "“Free VPN apps are just as safe as paid ones.”",
      fact: "Running global VPN servers costs money. Most free VPNs monetize by logging and selling browsing data — only audited options like Proton VPN's free tier are safe."
    },
    {
      myth: "“SMS text codes are the safest 2FA method.”",
      fact: "SMS codes can be intercepted through SIM-swapping attacks. An authenticator app (like Ente Auth or Aegis) or a hardware security key is significantly safer."
    },
    {
      myth: "“Deleting a photo removes all hidden information.”",
      fact: "Before sharing photos online, hidden EXIF metadata can still expose your exact GPS coordinates, phone model, and timestamp unless stripped first."
    },
    {
      myth: "“A VPN makes me completely untraceable.”",
      fact: "A VPN hides your IP address from websites, but browser fingerprinting, logged-in accounts, cookies, and timezone clues can still identify you."
    }
  ],

  guides: [
    {
      level: "Beginner",
      title: "Spot Phishing Links in 10 Seconds",
      points: [
        "Check the exact root domain before the first single slash (e.g. paypal.com-login.xyz is fake).",
        "Never trust urgent messages demanding immediate password resets or payments.",
        "Open sensitive accounts by typing the website address yourself instead of clicking email links."
      ]
    },
    {
      level: "Beginner",
      title: "Strong Passwords Without Memorizing Them",
      points: [
        "Use a unique 16+ character password for every account so one breach never compromises another.",
        "Store them in an open-source password manager (Bitwarden or Proton Pass) locked by one strong passphrase.",
        "Enable app-based 2FA on email, banking, and social accounts first."
      ]
    },
    {
      level: "Intermediate",
      title: "Stay Safe on Public Wi-Fi",
      points: [
        "Confirm websites use HTTPS before entering any credentials.",
        "Turn off auto-connect to open Wi-Fi networks and disable file sharing on laptops.",
        "Use a trusted VPN or your mobile data hotspot when accessing banking or sensitive work."
      ]
    },
    {
      level: "Intermediate",
      title: "Cut Down Phone App Tracking",
      points: [
        "Audit app permissions monthly: set Location, Camera, and Microphone to 'Only while using' or 'Deny'.",
        "Disable personalized ad IDs in Android (Privacy → Ads) and iOS (Tracking → off).",
        "Delete unused apps — dormant apps can still collect background telemetry."
      ]
    },
    {
      level: "Intermediate",
      title: "Stop Email Leaks with Aliases",
      points: [
        "Never give your primary banking email to shopping sites, newsletters, or free trials.",
        "Use SimpleLogin, Addy.io, or +aliases so you immediately know which company sold your address.",
        "Disable a leaked alias in one click instead of migrating your entire inbox."
      ]
    },
    {
      level: "Advanced",
      title: "Verify Downloads Before Installing",
      points: [
        "Download privacy software (Tor, KeePassXC, Mullvad) only from official domains.",
        "Use our local File Hash Verifier to check the SHA-256 checksum against the publisher's site.",
        "Never run cracked or pirated installers — they are a top vector for info-stealer malware."
      ]
    }
  ],

  glossary: [
    { term: "End-to-End Encryption (E2EE)", def: "Only the sender and recipient can read a message; not even the service provider can decrypt it." },
    { term: "Metadata", def: "Data about your data — who you messaged, when, how often, and from where — even if the content is encrypted." },
    { term: "Browser Fingerprinting", def: "Tracking your device without cookies by combining screen size, fonts, GPU, audio, timezone, and browser settings." },
    { term: "Zero-Knowledge", def: "A design where encryption happens on your device so the provider never sees your password or unencrypted files." },
    { term: "Two-Factor Auth (2FA / TOTP)", def: "A second time-based code (app or security key) required alongside your password to stop account takeovers." },
    { term: "Phishing", def: "Fake emails, messages, or look-alike websites crafted to trick you into revealing passwords or financial details." },
    { term: "Open Source", def: "Software whose source code is publicly inspectable so independent security researchers can verify privacy claims." },
    { term: "DNS-over-HTTPS (DoH)", def: "Encrypts your domain lookups so your ISP or Wi-Fi operator cannot log which websites you visit." },
    { term: "EXIF Metadata", def: "Hidden details saved inside photos, including GPS coordinates, camera model, date taken, and editing software." },
    { term: "SHA-256 Checksum", def: "A unique cryptographic fingerprint of a file used to confirm a download has not been altered or tampered with." },
    { term: "Email Alias", def: "A forwarding address that hides your real inbox so each website gets a separate, revocable email identity." },
    { term: "Global Privacy Control (GPC)", def: "A browser signal that legally instructs websites not to sell or share your personal data." }
  ],

  starterPacks: [
    {
      id: "starter-everyday",
      name: "Everyday Starter",
      level: "Beginner",
      desc: "Simple swaps that cut most tracking in under 20 minutes.",
      stack: [
        "Install Firefox + uBlock Origin (or Brave)",
        "Switch default search to DuckDuckGo or Startpage",
        "Move passwords into Bitwarden or Proton Pass",
        "Use Signal for private chats and calls"
      ]
    },
    {
      id: "starter-student",
      name: "Student & Remote Worker",
      level: "Intermediate",
      desc: "Clean, reliable privacy for study, documents, and public Wi-Fi.",
      stack: [
        "Migrate main inbox to Proton Mail or Tuta",
        "Protect accounts with Ente Auth or Aegis 2FA",
        "Enable Proton VPN or Mullvad on public Wi-Fi",
        "Store notes in Standard Notes or Obsidian + Proton Drive"
      ]
    },
    {
      id: "starter-high",
      name: "High-Privacy Setup",
      level: "Advanced",
      desc: "Minimized metadata, offline vaults, and hardened browsing.",
      stack: [
        "Use LibreWolf / Mullvad Browser + Tor Browser",
        "Keep critical secrets in KeePassXC (100% offline)",
        "Isolate sign-ups with SimpleLogin or Addy.io aliases",
        "Enable Quad9 / NextDNS + SimpleX Chat"
      ]
    }
  ]
};

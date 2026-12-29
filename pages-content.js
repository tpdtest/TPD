/**
 * THE PRIVACY DESK — ABOUT & PRIVACY POLICY TEXT (EASY TO EDIT)
 * ============================================================
 * Edit this single file to update or add new text sections to:
 *   1. The "About" section on the Home page (`index.html#about`)
 *   2. The "Privacy policy" page (`privacy.html`)
 *
 * No need to edit any HTML files!
 *
 * SUPPORTED FIELDS IN EACH SECTION OBJECT:
 * {
 *   heading: "Section Title",
 *   paragraphs: ["First paragraph.", "Second paragraph."],
 *   list: ["Optional bullet one", "Optional bullet two"]
 * }
 */

window.TPD_PAGES = {
  about: {
    title: "About The Privacy Desk",
    lead: "The Privacy Desk makes digital privacy easier to understand, practical to apply, and accessible to everyone. Explore thoughtful articles, clear educational resources, and free client-side tools designed to help you make informed choices about your data and your digital life.",
    taglineLines: ["Your Data, Your Rights.", "You Deserve Privacy."],
    sections: [
      {
        heading: "Who We Are",
        paragraphs: [
          "The Privacy Desk is an independent, international nonprofit organization dedicated to online privacy and internet freedom. We believe privacy is not a technical specialty reserved for experts, nor is it about having something to hide—it is a fundamental human right and the foundation of autonomy, dignity, and free expression in the digital age."
        ]
      },
      {
        heading: "What We Do",
        paragraphs: [
          "Modern digital life often forces people into an unfair trade: giving up personal data simply to communicate, learn, or work online. We exist to give everyday internet users clear alternatives and practical knowledge through three core areas:"
        ],
        list: [
          "Clear, Jargon-Free Education: We publish straightforward articles, lessons, and actionable guides that explain how online tracking works and how to strengthen everyday digital security without requiring a technical background.",
          "Guided Privacy Resources: Through structured resources such as our Starter Pack checklist and Privacy Checkup, we help individuals assess their current habits and take realistic, step-by-step measures to protect their accounts and devices.",
          "Free Client-Side Privacy Tools: We provide everyday utilities—including password and token generation, QR code creation, photo EXIF metadata removal, AES-GCM text and file encryption, SHA-256 file hashing, and local TOTP 2FA verification—built to run directly inside your browser."
        ]
      },
      {
        heading: "Our Approach: Privacy by Design",
        paragraphs: [
          "We practice what we teach. theprivacydesk.online is built to respect your privacy from the ground up: no advertising scripts, no behavioral analytics, no third-party tracking networks, and no data collection from our tools. Your inputs stay on your device, under your control."
        ]
      },
      {
        heading: "Get in Touch",
        paragraphs: [
          "Whether you have a question, feedback on a guide, or an inquiry about our mission, you can reach us directly at contact@theprivacydesk.online."
        ]
      }
    ]
  },

  privacyPolicy: {
    eyebrow: "THE PRIVACY DESK",
    titleLine1: "Privacy",
    titleLine2: "policy.",
    meta: [
      "Effective Date: December 27, 2026",
      "Website: theprivacydesk.online",
      "Organization: The Privacy Desk"
    ],
    intro: "At The Privacy Desk, protecting your privacy is not just a legal formality—it is the core of our mission. This Privacy Policy explains plainly how this website operates, what stays strictly on your device, and the limited circumstances in which technical or communication data may be processed.",
    sections: [
      {
        heading: "1. What This Website Does Not Do",
        paragraphs: [
          "This website is engineered to minimize data exposure by default. theprivacydesk.online is designed not to:"
        ],
        list: [
          "Set tracking cookies",
          "Run behavioral analytics or visitor profiling",
          "Load third-party CDN trackers",
          "Display advertisements or execute advertising scripts",
          "Collect, receive, view, log, or store any data you enter into or generate with our privacy tools"
        ]
      },
      {
        heading: "2. How Our Privacy Tools Work",
        paragraphs: [
          "All utilities available on this website—including password and token generation, QR code creation, photo EXIF metadata removal, AES-GCM text and file encryption, SHA-256 file hashing, and local TOTP 2FA verification—execute strictly client-side inside your web browser using standard Web APIs.",
          "Nothing you type, upload, encrypt, hash, or generate is ever transmitted to or stored by The Privacy Desk."
        ]
      },
      {
        heading: "3. Information Saved Locally in Your Browser",
        paragraphs: [
          "To improve usability without relying on servers or accounts, this website may store limited preference and progress data strictly in your browser's local storage on your own device. This includes:"
        ],
        list: [
          "Your selected visual theme preference",
          "Your Starter Pack checklist progress",
          "Your Privacy Checkup answers"
        ],
        afterParagraphs: [
          "This information never leaves your device and is inaccessible to The Privacy Desk. You can delete it instantly at any time by clearing your browser's site data for theprivacydesk.online."
        ]
      },
      {
        heading: "4. Website Hosting (GitHub Pages)",
        paragraphs: [
          "This website is hosted on GitHub Pages. While The Privacy Desk does not run server-side tracking or collect visitor logs, GitHub may automatically process standard technical connection information (such as your IP address and request metadata) to deliver the site securely and reliably, in accordance with GitHub's own Privacy Statement."
        ]
      },
      {
        heading: "5. Direct Email Communications",
        paragraphs: [
          "If you choose to contact us via email at contact@theprivacydesk.online, we receive your email address and the contents of your message. We use this information solely to read and respond to your inquiry. We do not sell, rent, trade, or share your contact details with third parties for marketing or commercial purposes."
        ]
      },
      {
        heading: "6. External Links",
        paragraphs: [
          "Our articles and educational resources may include links to independent third-party websites, tools, or social media platforms. The Privacy Desk does not control and is not responsible for the privacy practices of external sites. We encourage you to review the privacy policy of any external service you visit."
        ]
      },
      {
        heading: "7. Changes to This Policy",
        paragraphs: [
          "If we introduce new features or update how this website operates, we will revise this Privacy Policy and update the effective date at the top of the page. Any future changes will remain aligned with our commitment to strict data minimization and user privacy."
        ]
      },
      {
        heading: "8. Contact Us",
        paragraphs: [
          "If you have questions or concerns about this Privacy Policy or how this website handles data, please contact us at:"
        ],
        list: [
          "Email: contact@theprivacydesk.online",
          "Organization: The Privacy Desk — Your Data, Your Rights. You Deserve Privacy."
        ]
      }
    ]
  }
};

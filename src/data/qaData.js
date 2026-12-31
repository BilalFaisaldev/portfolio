/**
 * Verified Websites & Apps — QA & Testing Log
 * Lists real websites, SaaS platforms, utilities, and client builds tested by
 * Muhammad Bilal Faisal. Add new client/freelance websites or apps below as needed.
 */

export const qaCategories = [
  "All",
  "SaaS & B2B",
  "Web Apps",
  "Utilities & Tools",
  "Agency & Client",
];

export const qaTestedApps = [
  {
    id: "syncscope-qa",
    title: "SyncScope — Client Portal & Scope Protection",
    category: "SaaS & B2B",
    platform: "Web App / B2B SaaS",
    status: "Live Tested",
    role: "Full-Stack QA & Playwright E2E",
    url: "https://www.syncscope.site",
    domainLabel: "syncscope.site",
    summary:
      "End-to-end verification of a B2B SaaS client portal covering passwordless authentication, milestone sign-offs, cryptographic e-signatures, and subscription billing.",
    checks: [
      "Magic-link client onboarding & session isolation",
      "Stripe billing webhook idempotency & edge cases",
      "Role-based access control (RBAC) boundary checks",
      "SHA-256 milestone sign-off record integrity",
    ],
    testingTypes: ["E2E Automation", "Security / RBAC", "Webhook Testing"],
    tools: ["Playwright", "Postman", "Chrome DevTools"],
  },
  {
    id: "luxurystay-hms-qa",
    title: "LuxuryStay — Hotel Management Suite (HMS)",
    category: "SaaS & B2B",
    platform: "Web App / Commercial Suite",
    status: "Live Tested",
    role: "Functional & RBAC QA",
    url: "https://luxurystay-hms-103758282821.asia-southeast1.run.app/",
    domainLabel: "Cloud Run Live App",
    summary:
      "Hospitality management dashboard testing focused on reservation integrity, staff permission tiers, and multi-device operator workflows.",
    checks: [
      "Booking date-overlap & double-reservation guards",
      "Staff RBAC privilege & protected route checks",
      "Reservation checkout & room state transitions",
      "Responsive tablet & desktop operator UI",
    ],
    testingTypes: ["Functional QA", "RBAC Testing", "Responsive QA"],
    tools: ["Manual QA", "Chrome DevTools", "Cross-Viewport"],
  },
  {
    id: "dropbeam-qa",
    title: "DropBeam — Instant Wi-Fi Sharing & Clipboard",
    category: "Web Apps",
    platform: "Web App / Real-Time Sync",
    status: "Live Tested",
    role: "Real-Time & Stability QA",
    url: "https://dropbeem.onrender.com/",
    domainLabel: "dropbeem.onrender.com",
    summary:
      "Multi-device real-time testing of peer-to-peer local Wi-Fi file transfers, clipboard rooms, and WebSocket connection resilience.",
    checks: [
      "Concurrent multi-device WebSocket room sync",
      "Disconnect / reconnect recovery handling",
      "Large binary payload transfer stability",
      "Mobile & desktop browser compatibility",
    ],
    testingTypes: ["WebSocket QA", "Cross-Device", "Stability Testing"],
    tools: ["Manual QA", "Network Throttling", "DevTools"],
  },
  {
    id: "ods-qa",
    title: "Omar Digital Solutions (ODS)",
    category: "Web Apps",
    platform: "EdTech Website",
    status: "Live Tested",
    role: "UI, Form & Performance QA",
    url: "https://ods-courses.vercel.app/",
    domainLabel: "ods-courses.vercel.app",
    summary:
      "Responsive QA audit of an educational course platform covering mobile layouts, enrollment inquiry validation, and page load performance.",
    checks: [
      "Cross-viewport layout audit (375px–1440px)",
      "Enrollment form validation & empty/edge inputs",
      "Course directory navigation & CTA states",
      "Core Web Vitals & Lighthouse audit checks",
    ],
    testingTypes: ["Responsive QA", "Form Validation", "Performance"],
    tools: ["Lighthouse", "Chrome DevTools", "Manual QA"],
  },
  {
    id: "bilal-portfolio-qa",
    title: "MBF Portfolio & AI Video Studio",
    category: "Web Apps",
    platform: "Multi-Page Web App",
    status: "Live Tested",
    role: "Live Regression & Media QA",
    url: "https://bilalfaisaldev.online",
    domainLabel: "bilalfaisaldev.online",
    summary:
      "Production regression audit across multi-page HashRouter routes, FormSubmit email delivery, dual-theme switcher, and AI Video Studio playback.",
    checks: [
      "HTTP 200 checks on all video & thumbnail assets",
      "Video modal viewport bounds, Escape & X close",
      "FormSubmit AJAX email flow & validation states",
      "Zero horizontal overflow & dual-theme parity",
    ],
    testingTypes: ["Regression QA", "Media / Modal QA", "Accessibility"],
    tools: ["Chrome DevTools", "curl HTTP Checks", "Manual QA"],
  },
  {
    id: "instapdf-qa",
    title: "InstaPDF — In-Browser Document Studio",
    category: "Utilities & Tools",
    platform: "Web Utility / Client-Side",
    status: "Live Tested",
    role: "Functional & File-Handling QA",
    url: "https://instapdf.netlify.app/",
    domainLabel: "instapdf.netlify.app",
    summary:
      "Client-side document tool verification ensuring PDF merge, split, reorder, and conversion workflows operate cleanly without server uploads.",
    checks: [
      "PDF merge, split & page-reorder accuracy",
      "Client-side privacy (zero external file uploads)",
      "Invalid / corrupted file input error handling",
      "Desktop & mobile download trigger checks",
    ],
    testingTypes: ["Functional QA", "Negative Testing", "Browser QA"],
    tools: ["Manual QA", "Chrome DevTools", "File Edge Cases"],
  },
  {
    id: "png-webp-qa",
    title: "PNG to WebP Converter",
    category: "Utilities & Tools",
    platform: "Web Utility / Image Codec",
    status: "Live Tested",
    role: "Output Fidelity & Codec QA",
    url: "https://png-to-webp-converter-lrwt.vercel.app/",
    domainLabel: "png-to-webp-converter.vercel.app",
    summary:
      "Accuracy and compression QA for an in-browser WebP image converter verifying alpha transparency retention and output file reduction.",
    checks: [
      "Alpha transparency & visual fidelity retention",
      "File size compression ratio verification",
      "Multiple PNG batch conversion & download flow",
      "Zero-crash handling on unsupported file types",
    ],
    testingTypes: ["Output QA", "Negative Testing", "UI Verification"],
    tools: ["Manual QA", "Canvas DevTools", "Visual Diff"],
  },
  {
    id: "code-creative-suite-qa",
    title: "Code Creative — Commercial Client Software Suite",
    category: "Agency & Client",
    platform: "Private Client Web Apps",
    status: "Client QA",
    role: "Software Engineer & QA Specialist",
    url: null,
    domainLabel: "Private / NDA Client Builds",
    summary:
      "Ongoing commercial QA testing and API verification for agency client web applications built with Laravel, PHP, and JavaScript.",
    checks: [
      "REST API request/response & status verification",
      "Automated end-to-end regression workflows",
      "UI bug reproduction, triage & re-testing",
      "Pre-release staging smoke test checklists",
    ],
    testingTypes: ["API Testing", "E2E Automation", "Smoke & Regression"],
    tools: ["Postman", "QA Automation", "Laravel / PHP"],
  },
];

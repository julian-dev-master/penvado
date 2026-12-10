# Penvado business website
**Product requirements document · Version 1.0 · December 10, 2026 · Developer handoff**

## 1. Product brief
Build a small, public website that helps a buyer decide whether Penvado can solve a specific software problem, understand what an engagement delivers, and send a project inquiry directly to an engineer.

### Audience and buying situations

| Visitor | What brings them to the site | What they need to see |
| --- | --- | --- |
| Operations lead | Staff copy updates between a spreadsheet, CRM, and billing system. | A concrete integration example and how to describe their current workflow. |
| CTO or engineering lead | A customer needs a portal or enterprise sign-in, and the internal team has limited capacity. | Scope, deliverables, acceptance criteria, and who owns the handoff. |

### Launch decision
**Required stack:** Next.js App Router with JavaScript and JSX in `.js` files. Use CSS for styling and a Next.js Route Handler for the inquiry endpoint. This requirement supersedes the WordPress implementation in the earlier website plan.

**Release scope:** Four marketing pages, a privacy notice, a branded missing-page experience, and a functioning inquiry form. Customer accounts, billing screens, and single sign-on are examples of services Penvado sells. They are outside the scope of this marketing website.

**Primary action:** “Discuss your project” opens the contact page. A technical lead reviews the inquiry and replies to the sender. The business owner designates the lead and backup before launch.

### Definition of success
Before release, a tester can go from the homepage to a successful inquiry in one navigation step and one form submission. The designated test inbox receives one message, and replying reaches the submitted email address.

During the first 30 days after launch, count valid inquiries, inquiries that lead to a discovery call, and the service requested. The owner can track these from the inbox. Treat the first month as a baseline for future conversion targets.

## 2. Pages and content
Use the Penvado brand name, the supplied “Penvado P-nib monogram.png”, DM Sans, and the petrol, ink, and warm-paper palette. Use an approved legal name in the footer once the owner confirms it.

| ID & route | Required content | Acceptance |
| --- | --- | --- |
| WEB-01 · `/` | Hero, three services, illustrative billing workflow, and project invitation. | The hero CTA opens `/contact`. The example is visibly labeled “Illustrative project.” |
| WEB-02 · `/services` | Customer portals, system integrations, enterprise sign-in. For each, explain the starting problem, deliverables, and how the client tests the result. | Each service is directly linkable by a heading anchor. A project CTA follows the offers. |
| WEB-03 · `/approach` | Discovery, build, validation, and handoff. Describe the client’s technical point of contact. Include only owner-approved bios. | Each stage states what the client receives. If bios are pending, publish the roles and working process. |
| WEB-04 · `/contact` | Inquiry form, technical follow-up explanation, privacy link, and submission feedback. | Visitors can submit using only required fields. Full behavior is specified in section 3. |
| WEB-05 · `/privacy` | Owner-approved notice covering submitted data, purpose, recipients, retention, and privacy contact. | Accessible from the footer and form. Wording matches the configured mail and logging behavior. |
| WEB-06 · shared UI | Linked logo, navigation, footer, and a custom missing-page view with a home link. | Navigation works by keyboard on mobile and desktop. An unknown path shows the missing-page view and an HTTP 404. |

### Homepage copy and example
**Headline:** “Custom software for the work your team does by hand.”

**Supporting copy:** “We build customer portals, connect business systems, and add secure sign-in to existing products. You work directly with the engineers who build and launch your software.”

**Illustrative project:** Show how a customer’s address change moves from a portal to billing. Contrast the current manual steps with the proposed update and show how staff would see a failed sync. Use fictional data. Client logos, quotes, and project outcomes require owner approval.

## 3. Inquiry flow and acceptance
**FORM-01 · Fields.** Persistent labels mark required fields. Trim surrounding whitespace and enforce the same bounds on the server and in the form. The limits below are proposed defaults for version 1.

| Field | Rule |
| --- | --- |
| `name` · required | 1–100 characters after trimming. Accept spaces, accents, and non-Latin names. |
| `email` · required | Valid email address, up to 254 characters. Use the submitted address as Reply-To. |
| `description` · required | 10–3,000 characters. Prompt: “What happens today, and what would you like to change?” |
| `company` · optional | Up to 150 characters. |
| `targetDate` · optional | Valid calendar date in YYYY-MM-DD format. An empty value is accepted. |

**FORM-02 · Submission.** `POST /api/inquiry` accepts the fields above as JSON with a client-generated UUID in the Idempotency-Key header. Use a fresh key after edits. The server validates the input and sends one plain-text notification to a configured business inbox through an email provider. Set the sender and recipient in server configuration. Keep the full inquiry in the mailbox according to the approved retention policy.

| Result | Endpoint and visitor experience |
| --- | --- |
| Accepted for sending | Return 200 only after the provider acknowledges the send. Show “Thanks for describing your project. A Penvado engineer will review your note and follow up by email.” |
| Invalid input | Return 400 with field-specific errors. Retain entries, associate errors with their fields, and move focus to the first error. |
| Repeated or excessive requests | Disable submit while pending. Reuse a submission ID for a retry of the same payload and deduplicate delivery for at least 10 minutes. Return 429 with a retry interval for throttled requests. |
| Temporary failure | On timeout or mail-provider failure, return 503 and show a retry message. Keep the visitor’s entries. Reuse the same submission ID when retrying an unchanged inquiry. |

**FORM-03 · Delivery evidence.** Provider acceptance triggers the success message. Arrival at the monitored test inbox and a successful reply are separate end-to-end checks. Use a test recipient while developing. Log request ID, outcome, and time only. Keep form text, email addresses, and provider credentials out of URLs, analytics, and application logs. Verify that provider failures reach the technical lead using the request ID.

## 4. Next.js implementation requirements
**ENG-01 · Source policy.** Use Next.js with its React and React DOM dependencies as the only application framework. Write application code and tests in JavaScript. Use `.js` or `.mjs` for configuration, plain CSS or CSS Modules for styles, and a committed npm lockfile. Exclude TypeScript source, `tsconfig.json`, and TypeScript build steps from the project.

### Suggested repository layout

| Path | Responsibility |
| --- | --- |
| `app/layout.js`, `app/globals.css` | Shared navigation, footer, type, color tokens, and accessibility defaults. |
| `app/page.js`, `app/*/page.js` | Homepage and the four named subroutes in section 2. Render informational content as Server Components. |
| `components/InquiryForm.js` | Client Component for validation feedback, pending state, retry, and accessible confirmation. |
| `app/api/inquiry/route.js` | Node.js POST handler. Call shared validation, abuse controls, and the mail adapter. |
| `lib/inquiry.js`, `lib/mail.js` | Validation and server-only delivery logic. Keep provider details behind the mail adapter. |
| `app/not-found.js`, `app/robots.js`, `app/sitemap.js` | Missing-page experience and search-engine metadata. |
| `public/brand/`, `app/icon.png` | P-nib artwork and a small-size icon. Keep the full company name visible beside the header mark. |

**ENG-02 · Runtime and configuration.** Pin a supported Node.js LTS release and compatible Next.js version at implementation. Reproduce with `npm ci`. Define `dev`, `lint`, `test`, `build`, and `start` scripts. Run ESLint separately. Serve the production build with a Node.js runtime so the POST handler can execute.

**ENG-03 · Environment.** Document the canonical site origin, verified sender, recipient inbox, and provider credential in `.env.example` with dummy values. Read mail settings only on the server. Fail clearly if delivery is unconfigured. The owner selects the delivery provider. Use provider-backed idempotency or shared storage for deduplication across restarts and workers. Proposed throttle: five submissions per client per ten minutes. Enforce it on the server using a shared limiter or equivalent host control.

**ENG-04 · Hosting target.** Prepare for Hostinger’s Node.js web app offering. Confirm the actual plan supports the selected runtime, server-side requests, environment variables, and outbound mail-provider access. Use a local production build for handoff. A static-only export cannot run this contact endpoint.

## 5. Quality and verification
The following are proposed release criteria. Run the checks against a local production build or a private test environment and record observed results beside the release candidate commit.

| ID | Test | Pass condition |
| --- | --- | --- |
| QA-01 · Build | From a clean checkout run `npm ci`, `npm run lint`, `npm test`, `npm run build`, and `npm start`. | All commands succeed. Application source and project configuration pass the JavaScript-only check. |
| QA-02 · Navigation | Open all five page URLs directly. Use the header, mobile menu, footer, service anchors, and an unknown URL. | Expected routes and anchors resolve. Primary CTAs open the form. The missing-page test returns 404. |
| QA-03 · Responsive UI | Review at 320, 390, 768, and 1440 CSS pixels. Test current Chrome and Safari, including a mobile browser. | No horizontal overflow, clipped content, obscured focus, or inaccessible controls. The logo reads at small sizes. |
| QA-04 · Accessibility | Target WCAG 2.2 AA. Check labels, focus order, landmarks, contrast, and announced form errors and status by keyboard and screen reader. | One clear page heading and usable input labels per page. All flows work by keyboard. Normal text contrast is at least 4.5:1. |
| QA-05 · Form | Test required-only, all-fields, invalid, repeated submit, provider outage, retry, and throttling. | Status codes and feedback match section 3. Exactly one inbox message for repeated identical submission ID and payload. Reply-To works. |
| QA-06 · Speed | On a production build, run three cold-cache mobile Lighthouse checks on Home and Contact using the same default mobile profile. | Target median performance score ≥90 per page and median layout shift ≤0.1. Record the test settings and results. |
| QA-07 · Search and privacy | Review titles, descriptions, canonical URLs, sharing preview, sitemap, and robots rules. Inspect form request handling and app logs. | Public pages have distinct metadata. Canonical URLs use the verified origin. Private previews stay access-controlled. Logs match FORM-03. |

### Visual acceptance
Use petrol `#104843` for primary actions, ink `#192E2B` for text, and warm paper `#FFFDF7` for the background. Keep the hero CTA visible early on mobile. Verify the solid P mark at 16 and 32 pixels and provide a visible focus style for navigation and buttons.

## 6. Handoff and deployment readiness
### Suggested delivery sequence
1. **Content and design.** The business owner confirms offers, example labeling, public brand name, team copy, and inquiry ownership. The developer finalizes the mobile and desktop layouts.
2. **Page implementation.** Build the App Router shell, shared components, four marketing pages, privacy notice, and missing-page view. Review copy and navigation against WEB-01–06.
3. **Inquiry implementation.** Wire validation, the mail adapter, deduplication, and throttling. Exercise error and retry paths with a test mailbox and a stubbed provider.
4. **Release candidate.** Build locally in production mode, complete QA-01–07, and deliver the evidence for owner review. Deployment is a later decision.

### Inputs and owners

| Decision | Owner | Needed by |
| --- | --- | --- |
| Public company identity, bios, privacy contact, and retention policy | Business owner | Content sign-off |
| Monitored inbox, backup reviewer, and email service | Business owner + technical lead | End-to-end delivery test |
| Production domain, proof of control, and suitable Hostinger plan | Business owner | Deployment review |
| Runtime versions, delivery retry behavior, and throttling configuration | Developer | Release candidate |

### Handoff package
Deliver the source repository and lockfile, setup README, environment example, page inventory, and QA results. Include test-inbox receipt evidence with contact data redacted, known issues with owners, and the exact commit reviewed. Record the prior known-good release and restore procedure for subsequent releases.

**Approval boundary.** Completing these requirements makes the implementation ready for a deployment decision. Public hosting changes, DNS cutover, and switching the form to a live recipient require separate owner authorization.

### Technical references
- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Hostinger Node.js web apps](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

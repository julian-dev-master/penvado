# Project memory

## Product intent & audience

- "Penvado" — a professional business website (vite-react SPA).
- Positions the business as engineer-led: services include customer portals, integrations, and enterprise sign-in solutions.
- Audience: prospective business clients evaluating services; site supports discovery → inquiry conversion.

## Brand personality & voice

- Warm but precise: "engineer-led delivery" framing; credible, craftsmanlike tone.
- Brand named Penvado; palette personality is calm, professional, slightly editorial (paper/ink metaphor).

## Visual design & UX direction

- Colors: warm paper background, petrol primary, ink text.
- Typography: DM Sans.
- Single-page app with multiple routed "pages"/screens: homepage (hero, services, workflow illustration, CTA), Services detail, Approach (discovery-to-handoff process), Contact, Privacy notice, branded 404.
- In-app navigation including mobile navigation.
- Contact form: client-side validation, success states, keyboard-friendly focus states; responsive styling throughout.
- Icons via lucide-react (per stack constraints); Lucide used for logos.

## Decisions, constraints & rationale

- Kept the existing single-screen Vite + React stack; translated the brief into a multi-screen single-page experience rather than adding framework overhead.
- Inquiry submissions are stored durably via Supabase, chosen so submissions survive refresh; storage activates when the Supabase environment is connected/configured.
- `@/` path alias used for module imports.
- Verified with lint, type check, and production build; removed unused references surfaced by lint.

## Open questions & assumptions

- Supabase connection/env not yet available — form storage is wired but unverified end-to-end; confirm credentials and test submission flow once connected.
- Brief contents (exact palette values, copy details) were supplied externally; assume those are the canonical brand source going forward.
- No explicit domain/deployment target mentioned yet.
# Specification

## Summary
**Goal:** Rebrand the app to EngiNotes, update Contact support details, and ensure admin-only features remain restricted via the existing backend allowlist (Internet Identity Principal-based).

**Planned changes:**
- Replace all user-facing “NoteHub”/“Notes Hub” references with “EngiNotes” across the frontend (header branding, Home/About copy, CTAs).
- Update site metadata: change the HTML document title to “EngiNotes - Engineering Notes Platform” and switch the favicon to the new EngiNotes logo asset.
- Update Contact page support + feedback emails to `archanamusr@gmail.com` and add phone number `9944211620` with a mobile-actionable `tel:` link.
- Replace the header logo image with the new EngiNotes logo and set its alt text to “EngiNotes”.
- Keep admin-only actions (entry edits and payment/admin management) restricted to the existing admin allowlist; remove any email/password gating and ensure no password (including “Archu@2005”) is stored or hard-coded.

**User-visible outcome:** The site appears as EngiNotes everywhere (name, logo, title/favicon), the Contact page shows the new email and phone number, and only allowlisted admins can access the admin panel while others see an access-denied experience.

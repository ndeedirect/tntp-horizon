# Implementation Plan - TNTP Branding Updates

Update the application title, branding, meta tags, and links to reflect "TNTP" (The New Tomorrow's Project) and the domain "tntp.com.ng".

## Scope Summary
- **Frontend Branding:** Update the application title and branding to reflect "TNTP" and "The New Tomorrow's Project".
- **Domain Context:** Ensure links or meta tags reflect `tntp.com.ng` where appropriate.
- **Maintenance:** Local state/LocalStorage prototype remains the core architecture for this environment.

## Affected Areas
- `index.html`: Update meta titles and descriptions.
- `src/pages/auth/LoginPage.tsx`: Update display title.
- `src/components/layout/AppLayout.tsx`: Update sidebar title.
- `src/App.tsx`: Update any global titles if applicable.

## Ordered Phases

### Phase 1: Branding Updates (quick_fix_engineer)
- Update `index.html` title and meta tags to "TNTP - The New Tomorrow's Project" and reflect `tntp.com.ng` in canonical URL/meta links if present.
- Update `src/pages/auth/LoginPage.tsx` (if it exists) to display "TNTP" instead of "PayCluster".
- Update `src/components/layout/AppLayout.tsx` (if it exists) sidebar title to "TNTP Dashboard".
- Update `src/App.tsx` (if it contains relevant title references).

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. quick_fix_engineer — Apply branding updates to the existing prototype.

**Per-agent instructions:**
### 1. quick_fix_engineer
- **Phases:** Phase 1
- **Scope:** Update the project name and branding from "PayCluster" to "TNTP" or "The New Tomorrow's Project" across the application files.
- **Files:**
    - `index.html`
    - `src/pages/auth/LoginPage.tsx`
    - `src/components/layout/AppLayout.tsx`
    - `src/App.tsx`
- **Depends on:** none
- **Acceptance criteria:**
    - The browser tab title shows "TNTP - The New Tomorrow's Project".
    - The login page (or auth page) shows "TNTP".
    - The sidebar/dashboard layout shows "TNTP Dashboard" or "TNTP".

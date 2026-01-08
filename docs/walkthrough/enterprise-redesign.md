# Enterprise Redesign Walkthrough

## Overview
The SB Maintenance website has been completely re-architected to align with the "Architecture of Trust" philosophy. The result is a calm, industrial, and highly credible digital platform.

## Key Changes Implemented

### 1. Visual Foundation
- **Palette**: Shifted to "Concrete & Steel" (Slate-50 to Slate-900) with "Safety Orange" (orange-600) for strict functional actions.
- **Typography**: `Inter` is now enforced globally. Headings use tight tracking for an "engineered" feel. Phone numbers use `monospace` for data-like precision.
- **Spacing**: A rigid `4px` grid system is applied via global utility classes and component tokens.

### 2. Component System
- **Header**: Now functions as a "Utility Bar". Navigation is uppercase, high-contrast, and focused on the 24/7 emergency line.
- **Hero**: Replaced marketing fluff with a "Status Board". Includes "Operational 24/7" pulse indicator and technical job references.
- **Service Matrix**: The homepage "Features" section was rebuilt as a strict grid of services, focusing on technical scope (Chemical match, Soft wash, etc.) rather than sales copy.

### 3. Page Renovations
- **Home**: Introduced the "Stat Line" (Avg Response < 24h).
- **Gallery**: Converted to "Operations Log". Each image now carries metadata (ID, Surface Type, Method) to demonstrate technical competence.
- **Contact**: Rebuilt as an "Operations Centre". The form is now a "Ticket System" that asks for Urgency (Routine/Emergency), framing the user as a partner/client rather than a lead.

## Verification
- **Build**: Passing (`npm run build`).
- **Styles**: All legacy "soft" styles (gradients, rounded-xl) have been removed.
- **Performance**: High contrast and zero layout shift design patterns used.

## Conclusion
The site now effectively communicates: "We are the infrastructure experts."

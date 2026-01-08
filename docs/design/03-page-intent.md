# UX Intent & Page Schematics

## Global Elements
- **Header**: Fixed height (64px). White background, single border-bottom.
  - *Left*: Logo (Text based "SB Maintenance" - Inter Bold).
  - *Right*: "0800 726 246" (Monospace font for numbers, clickable).
  - *Nav*: Hidden on mobile, simple text links on Desktop.
- **Footer**: "The Ledger". 4-column grid. Address, Contact, Links, Legal. Dark Slate background.

## 1. Homepage (`/`)
**Goal**: Instantly confirm capability and geography.
- **Hero**:
  - *Visual*: Split screen (Desktop) or Vertical Stack (Mobile).
  - *Left*: H1 "Commercial Graffiti Elimination." + Sub "The Wellington Region's infrastructure partner." + Primary CTA "Request Service".
  - *Right*: High-res, un-tinted photo of a technician in PPE working on a wall.
- **"The Stat Line"**:
  - A simple strip: "24h Response" • "100% Wellington Owned" • "SafeContractor Approved"
- **Service Matrix**:
  - Grid of cards. No icons. Just Typography.
  - Card 1: "Graffiti Removal" - H3 + 2 line description.
  - Card 2: "Protective Coatings" - H3 + 2 line description.
  - Card 3: "Chemical Treatment" - H3 + 2 line description.
- **Evidence Grid** (Mini Gallery):
  - 3 photos. Sharp edges. Captions underneath (Location, Date).
- **Trust Block**:
  - Logos of generic types (Council, Commercial, Strata) in greyscale.

## 2. Gallery (`/gallery`)
**Goal**: Proof of outcome.
- **Layout**: Masonry or Strict Grid.
- **Interaction**: Click to expand.
- **Metadata**: Every photo should ideally have:
  - "Surface Type" (e.g., Brick, Glass)
  - "Method" (e.g., Chemical, Soft Wash)
  - *Why*: Shows technical expertise, not just "cleaning."

## 3. Contact (`/contact`)
**Goal**: Low-friction intake.
- **Layout**: Two columns.
- **Left**: "Service Request". The Form.
  - Fields: Name, Company (New), Email, Phone, Urgency (New Dropdown: Routine/Emergency), Message.
- **Right**: "Operations Centre".
  - Map (Grayscale).
  - Address block.
  - Direct dial numbers for "Emergency" vs "General Enquiries".

## 4. Privacy (`/privacy`)
- **Layout**: Single column, text-heavy. Styled like a legal document. serif font for body? No, stick to Inter for consistency.

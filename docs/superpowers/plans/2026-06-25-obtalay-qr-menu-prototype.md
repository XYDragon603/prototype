# Obtalay Salaya QR Menu Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static single-page restaurant QR ordering prototype with mobile-first screens, item customization, cart flow, customer confirmation, kitchen preview, and presentation support sections.

**Architecture:** Use one HTML page with screen sections inside a centered phone shell and switch between states in plain JavaScript. Keep menu data and cart state in memory, render dynamic sections from a small item dataset, and use CSS for the restaurant theme, sticky cart bar, and presentation cards below the phone flow.

**Tech Stack:** HTML, CSS, JavaScript

---

## File Structure

- Create: `index.html`
- Create: `style.css`
- Create: `script.js`
- Modify: `docs/superpowers/specs/2026-06-25-obtalay-qr-menu-prototype-design.md`

### Task 1: Build the static app shell

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create the document structure**

Add a full HTML document with:

- A page wrapper
- A centered phone frame
- Section containers for `landing`, `menu`, `detail`, `cart`, and `sent`
- Containers for dynamic menu cards, detail content, cart rows, order summary, kitchen preview, help section, and before-vs-after note
- Buttons with stable IDs for JavaScript hooks

- [ ] **Step 2: Include presentation support content**

Add static copy in the HTML for:

- `Why this helps`
- `Before vs After`
- Footer presentation note if needed

- [ ] **Step 3: Wire assets**

Link `style.css` and `script.js` from the HTML head/body and ensure the page can run by opening `index.html` directly.

### Task 2: Build the visual system and layout

**Files:**
- Create: `style.css`

- [ ] **Step 1: Create the global theme**

Add CSS variables for:

- Deep red primary color
- Warm beige background
- Accent red-orange
- Surface, border, text, and muted colors

Apply a mobile-first base style with:

- Centered layout
- Phone shell
- Rounded cards
- Subtle shadows
- Readable type hierarchy

- [ ] **Step 2: Style each screen**

Add styles for:

- Landing hero
- Category chips
- Menu cards with placeholder art blocks
- Spice option pills
- Special request textarea
- Cart rows and total area
- Confirmation card
- Kitchen preview cards
- `Why this helps` and `Before vs After` cards

- [ ] **Step 3: Add interaction affordances**

Style:

- Back buttons on all post-landing screens
- Sticky cart button at the bottom of the menu screen
- Selected chip/option states
- Preparing / delivery labels
- Empty-cart state

### Task 3: Add application state and rendering logic

**Files:**
- Create: `script.js`

- [ ] **Step 1: Define data and initial state**

Add:

- Menu item array with category, price, placeholder label, and item-specific allergy text
- App state for current screen, previous screen, selected category, active item, cart items, table number, and next order number

- [ ] **Step 2: Render menu and sticky cart summary**

Implement functions to:

- Render category tabs
- Filter menu cards by selected category
- Open the detail screen from an Add button
- Calculate selected item count and total price
- Update the sticky cart button text and visibility

- [ ] **Step 3: Render item detail and add-to-cart flow**

Implement functions to:

- Fill the detail screen with the chosen item
- Set and store spice level
- Read special request input
- Add the customized item to the cart
- Merge quantities only when item, spice level, and request match

- [ ] **Step 4: Render cart and send-order state**

Implement functions to:

- Show cart rows with quantity and line totals
- Show cart total
- Handle empty-cart messaging
- Switch to the sent screen on `Send Order to Kitchen`

- [ ] **Step 5: Render confirmation and kitchen preview**

Implement functions to:

- Show the confirmation message and loyalty point note
- Build a dine-in kitchen preview based on the actual cart
- Show sample delivery order content beside or below the dine-in preview
- Keep customer confirmation and kitchen preview on the same sent screen

- [ ] **Step 6: Add back navigation**

Implement screen history behavior so that:

- Menu goes back to landing
- Detail goes back to menu
- Cart goes back to menu
- Sent goes back to cart

### Task 4: Manual verification

**Files:**
- Test: `index.html`

- [ ] **Step 1: Open the prototype**

Run:

```powershell
Start-Process index.html
```

Expected:

- The page opens in a browser without a build step

- [ ] **Step 2: Verify the main flow**

Click through:

- Landing -> Menu
- Menu -> Detail
- Detail -> Add to Cart
- Menu sticky cart -> Cart
- Cart -> Send Order

Expected:

- Every required screen appears
- Back buttons are visible after landing
- Cart count and total update correctly
- Sent screen includes both confirmation and kitchen preview

- [ ] **Step 3: Verify presentation sections**

Expected:

- `Why this helps` is present in English
- `Before vs After` clearly describes AS-IS vs TO-BE
- Allergy text changes correctly for each selected item

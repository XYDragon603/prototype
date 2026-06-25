# Obtalay Salaya QR Menu Prototype Design

**Date:** 2026-06-25

**Project:** Static web prototype for an ICMB235 Management, Organisation and Behaviour presentation

## Goal

Build a simple, realistic static web prototype for Obtalay Salaya that demonstrates how a customer can scan a table QR code, browse a digital menu, customize dishes, place a dine-in order for Table 3, send the order to the kitchen, and receive a loyalty point message.

## Context

Obtalay Salaya is an independent Thai seafood restaurant near Mahidol University. Current operations rely on physical menus, staff taking orders manually, POS and QR payment, plus Grab and LINE MAN for delivery. The prototype should present a clear improvement path by showing a QR menu and self-ordering flow without introducing backend complexity.

## Product Direction

The prototype will be a single-screen, mobile-first web app displayed like a phone interface. It should feel like a realistic restaurant ordering experience rather than a slide deck. The design should emphasize the customer journey from scanning a QR code to sending an order, while still showing how the kitchen receives dine-in orders separately from delivery orders.

## Audience And Use Case

- Primary audience: university lecturer and classmates during a presentation
- Primary use: live demo or screen recording during class
- Success criteria: viewers can understand the operational problem and see how the digital ordering concept improves speed, clarity, and customer retention

## Constraints

- Use only HTML, CSS, and JavaScript
- No backend, no database, no authentication
- All text must be in English
- The prototype must work as a static file opened locally in a browser
- Interactions should be clickable and easy to understand
- The layout should be mobile-first and styled like a phone screen
- Use a single-page app structure with simulated screen switching
- Keep the code in exactly three files: `index.html`, `style.css`, and `script.js`
- Prioritize a smooth demo flow over feature complexity

## Experience Overview

The app will run as a single-page prototype with state-based screen switching. Users stay within the same phone frame while the visible content changes as they move through the ordering flow.

Flow:

1. Landing screen
2. Menu screen
3. Food detail screen
4. Cart screen
5. Order sent screen
6. Kitchen view section
7. Why this helps section

## Visual Design

### Theme

- Primary colors: deep red and warm beige
- Accent color: muted orange-red for price and reward highlights
- Background: soft beige with subtle depth
- Surface style: rounded cards, light shadows, clean spacing

### Tone

- Clean and presentable for class
- Realistic enough to suggest a usable product
- Simple enough that the system flow remains obvious in a quick demo

### Content Style

- Menu cards will use styled placeholder illustration blocks rather than external food photos
- Typography should be clear and modern, with strong headings and readable body text
- Labels such as category chips, table number, and order status should be visually distinct

## Screen Specifications

### 1. Landing Screen

Purpose: establish the restaurant identity and the dine-in table context.

Required content:

- Restaurant name: `Obtalay Salaya`
- Table number: `Table 3`
- Primary button: `Start Order`
- Supporting text: `Physical menu available upon request`

Interaction:

- Clicking `Start Order` moves to the menu screen

### 2. Menu Screen

Purpose: let the customer browse categories and start adding items.

Required categories:

- Seafood
- Thai Dishes
- Drinks
- Promotions

Required menu items:

- Tom Yum Seafood - 180 THB
- Fried Rice with Crab - 120 THB
- Stir-fried Squid with Basil - 160 THB
- Thai Iced Tea - 45 THB

Card content per item:

- Styled image placeholder area
- Dish name
- Price in THB
- Add button

Interaction:

- Category chips visually switch the active section
- Clicking `Add` on an item opens the food detail screen for that item
- A cart summary indicator should reflect the current number of selected items
- A sticky cart button must stay visible at the bottom and show selected item count plus total price
- A clear Back button must be visible on this screen

### 3. Food Detail Screen

Purpose: simulate dish customization before adding to cart.

Required content:

- Dish name and price
- Spice level options: Mild, Medium, Spicy
- Item-specific allergy information
- Special request input
- Button: `Add to Cart`

Interaction:

- User can select exactly one spice level
- User can type a short special request
- Clicking `Add to Cart` stores the selection in local page state and returns the user to the menu or cart flow
- A clear Back button must be visible on this screen

Allergy mapping:

- Tom Yum Seafood: `Contains seafood`
- Fried Rice with Crab: `Contains seafood`
- Stir-fried Squid with Basil: `Contains seafood`
- Thai Iced Tea: `Contains dairy`

### 4. Cart Screen

Purpose: show the dine-in order before submission.

Required content:

- Table label: `Table 3`
- Selected items
- Quantity per item
- Total price
- Primary button: `Send Order to Kitchen`

Interaction:

- Clicking `Send Order to Kitchen` moves to the order sent screen
- The order should feel finalized at this point, with the chosen items displayed clearly
- A clear Back button must be visible on this screen

### 5. Order Sent Screen

Purpose: confirm order submission and communicate customer benefit.

Required content:

- Confirmation message: `Your order has been sent to the kitchen`
- Estimated waiting time: `8 minutes`
- Loyalty message: `You earned 1 point. Collect 5 points for 10% off.`
- A kitchen view preview on the same screen
- A clear Back button must be visible on this screen

Interaction:

- This can include a button such as `View Kitchen Status` or `See Order Summary` if needed for continuity, but the core success state must remain simple

### 6. Kitchen View Preview

Purpose: show how the order appears operationally immediately after customer submission.

Required dine-in order content:

- Order `#018`
- Table `3`
- Order type: `Dine-in`
- Ordered items
- Status: `Preparing`

Required comparison element:

- A sample delivery order label or card
- This must clearly show that delivery orders are visually separated from dine-in orders

Design intent:

- Slightly more dashboard-like than the customer screens
- Still visually consistent with the overall prototype

### 7. Why This Helps Section

Purpose: connect the prototype to the business problem being presented.

Required bullet points:

- Reduces waiting for staff
- Reduces handwritten order mistakes
- Helps kitchen see table number clearly
- Helps separate dine-in and delivery orders
- Supports loyalty rewards and repeat visits

### 8. Before Vs After Note

Purpose: explain the operational change from the current process to the proposed one.

Required content:

- A short `Before vs After` comparison note
- `Before` explains that the AS-IS process depends on staff writing orders manually
- `After` explains that the TO-BE process allows customers to send orders digitally with table number information

## Interaction Model

The prototype will use front-end state only.

- Screen changes will be simulated with JavaScript by showing and hiding sections
- Menu data will live in a JavaScript array of objects
- Cart state will exist only in memory for the active session
- Sending the order will not contact any server; it will trigger a local UI transition
- Every screen after landing will include a Back button that returns to the previous logical step

## Data Model For The Prototype

Each menu item should include enough data to drive the UI:

- id
- name
- category
- price
- allergy note
- placeholder label or icon text

Each cart item should track:

- item id
- item name
- price
- quantity
- selected spice level
- special request text

## File Structure

The prototype should remain intentionally small:

- `index.html` for structure and all screen containers
- `style.css` for layout, theme, mobile styling, and component visuals
- `script.js` for menu rendering, state transitions, cart logic, and UI updates

## Responsiveness

- The prototype should be designed mobile-first
- It should look best at phone width while still remaining readable on desktop
- On larger screens, the phone frame can sit centered on the page with supporting sections below it

## Error Handling And Simplifications

Because this is a presentation prototype, behavior should stay intentionally simple:

- No validation beyond what is needed for a smooth demo
- No real payment flow
- No persistent loyalty tracking
- No backend order queue
- No delivery integration beyond the visual sample card

If the cart is empty, the cart view should still remain understandable, but the primary demo path should focus on a successful add-to-cart and send-order sequence.

## Acceptance Criteria

The final prototype is complete when:

- It uses only HTML, CSS, and JavaScript
- It opens locally without any build step
- It presents a phone-like ordering interface
- It includes all required text and menu items in English
- Users can click through the full ordering flow from landing to sent state
- The cart updates when an item is added
- The sticky cart button shows selected item count and total price
- Every post-landing screen has a clear Back button
- The sent screen shows both customer confirmation and kitchen preview
- Allergy information changes correctly per selected item
- The kitchen preview shows dine-in order details and a separate delivery example
- The bottom section clearly explains business benefits for the presentation
- The prototype includes a clear `Before vs After` note for AS-IS vs TO-BE

## Out Of Scope

- Real QR scanning
- Real kitchen printing or POS integration
- User accounts or login
- Online payment
- Back-office analytics
- Persistent order history

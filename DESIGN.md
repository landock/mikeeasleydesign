```markdown
# Design System Document

## 1. Overview & Creative North Star: "The Digital Archivist"

This design system is built upon the concept of **The Digital Archivist**. It rejects the cluttered, "dashboard-heavy" aesthetics of typical developer portfolios in favor of a high-end editorial experience. The goal is to present code and career achievements as curated artifacts rather than a database dump.

By leveraging **Newsreader** (a sophisticated serif) against **Inter** (a precision sans-serif), we create a tension between classic intellectualism and modern technical rigor. The layout strategy moves away from the "Bootstrap grid" look, instead utilizing **intentional asymmetry** and **tonal layering** to guide the eye. We prioritize white space not as "empty room," but as a structural element that confers importance upon the content it surrounds.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule

The palette is rooted in a sophisticated interplay of deep charcoals and soft, limestone whites, with Slate Blue (`primary`) serving as a quiet, authoritative accent.

### The "No-Line" Rule
To achieve a premium, custom feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries between content areas must be defined solely through:
1.  **Background Color Shifts:** Transitioning from `surface` to `surface-container-low`.
2.  **Generous White Space:** Using the `16` (5.5rem) or `20` (7rem) spacing tokens to create mental resets for the user.

### Surface Hierarchy & Nesting
Instead of flat boxes, treat the UI as physical layers.
*   **Base:** `surface` (#f7f9fb)
*   **Sub-sections:** `surface-container-low` (#f0f4f7)
*   **High-Priority Cards:** `surface-container-lowest` (#ffffff) sitting atop a `surface-container-high` background.

### The "Glass & Gradient" Rule
For floating elements (like a sticky navigation bar), use **Glassmorphism**:
*   **Background:** `surface` at 70% opacity.
*   **Backdrop Blur:** 12px to 20px.
*   **Signature Texture:** Use a subtle linear gradient on main CTAs (e.g., `primary` to `primary-dim`) to provide a tactile, "ink-on-paper" depth that flat hex codes cannot replicate.

---

## 3. Typography: Editorial Authority

The typographic system is the voice of the brand. It uses a high-contrast scale to ensure a clear information hierarchy.

*   **The Display & Headline (Newsreader):** Used for names, section titles, and pull-quotes. It should feel like a broadsheet newspaper—authoritative and timeless.
    *   *Scale:* `display-lg` (3.5rem) for the hero name; `headline-md` (1.75rem) for section headers.
*   **The Body & Label (Inter):** Used for technical descriptions and metadata. Inter provides a "clean-room" technical feel that balances the warmth of the serif.
    *   *Scale:* `body-lg` (1rem) for project descriptions; `label-md` (0.75rem) for tech stacks.

**Editorial Tip:** Use `letter-spacing: -0.02em` on `display-lg` to tighten the serif headers for a more "custom-set" appearance.

---

## 4. Elevation & Depth: Tonal Layering

We avoid traditional material shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by "stacking." A code snippet block (`surface-container-highest`) placed on a `surface` background creates a natural inset look without a single drop shadow.
*   **Ambient Shadows:** If an element must float (e.g., a "Hire Me" modal), use an ultra-diffused shadow:
    *   `box-shadow: 0 20px 50px rgba(42, 52, 57, 0.05);` (Using a tinted `on-surface` color).
*   **The "Ghost Border" Fallback:** If accessibility requires a border, use `outline-variant` (#a9b4b9) at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary` (#515f74), text `on-primary` (#f6f7ff). Roundedness: `md` (0.375rem). No shadow.
*   **Secondary:** Background `surface-container-high`, text `primary`. 
*   **Tertiary (The "Link" Button):** Newsreader Italics, `primary` color, no background, with a subtle 1px underline using the `surface-tint`.

### Cards (Project/Experience)
*   **Rules:** No borders. Use `surface-container-low` for the card body. 
*   **Spacing:** Use `8` (2.75rem) padding internally to maintain the "Generous Whitespace" mandate.
*   **Transition:** On hover, shift background to `surface-container-highest`.

### Chips (Tech Stack)
*   **Style:** `surface-container-highest` background, `on-surface-variant` text.
*   **Roundedness:** `full` (9999px) for a soft, pill-like aesthetic.
*   **Sizing:** `label-md` typography.

### Input Fields
*   **Style:** Minimalist underline only. Use `outline` color for the 1px underline. 
*   **Focus State:** The underline transitions to `primary` and thickens to 2px. No "box" around the input.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts (e.g., a 2/3 width project description next to 1/3 width metadata).
*   **Do** use `headline-sm` in Newsreader for small sub-headers to maintain the "Editorial" feel even in small spaces.
*   **Do** allow content to "breathe" by using the `24` (8.5rem) spacing token between major sections.

### Don't
*   **Don't** use dividers or `<hr>` tags. Use background color shifts (`surface` to `surface-container-low`) to separate content.
*   **Don't** use pure black (#000). Always use `on-surface` (#2a3439) for text to maintain the sophisticated "charcoal" look.
*   **Don't** use standard "system" shadows. If it looks like a default component, it is wrong for this design system.
*   **Don't** crowd the edges. Ensure a minimum page margin of `12` (4rem) on desktop.

---

## 7. Signature Interaction: The "Soft Entrance"
All page transitions and element reveals should use a soft, staggered fade-in with a slight Y-axis shift.
*   **Duration:** 600ms
*   **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (Quintic Out)
This ensures the site feels "fluid" and "expensive" rather than "snappy" or "utilitarian."```
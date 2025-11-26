## 🎨 COLOR PALETTE

### Primary Colors
* **Slate Blue:** `#1E293B` (Primary headers, navigation, dark UI elements)
* **Electric Blue:** `#3B82F6` (Primary CTAs, links, active states, data visualization)
    * *Hover State:* `#2563EB`
* **Sky:** `#0EA5E9` (Secondary accents, gradients)

### Neutral Gray Scale (Hex Codes)
| Name | Hex Code | Usage |
| :--- | :--- | :--- |
| Gray 950 | `#0A0F1E` | Darkest backgrounds |
| Gray 900 | `#0F172A` | Primary text (light mode) |
| Gray 700 | `#334155` | Secondary text, subheadings |
| Gray 500 | `#64748B` | Muted text, icons, disabled states |
| Gray 400 | `#94A3B8` | Placeholder text, subtle icons |
| Gray 300 | `#CBD5E1` | Borders, dividers, input borders |
| Gray 200 | `#E2E8F0` | Subtle borders, card outlines |
| Gray 100 | `#F1F5F9` | Background sections, card backgrounds |
| Gray 50 | `#F8FAFC` | Lightest surface backgrounds |
| White | `#FFFFFF` | Primary canvas, card surfaces, button text |

### Semantic Accent Colors
* **Emerald Green (Success):** `#10B981` (Hover: `#059669`)
* **Amber (Warning):** `#F59E0B`
* **Red (Error):** `#EF4444`

### Gradient Definitions
* **Primary Gradient:** `linear-gradient(135deg, #3B82F6, #0EA5E9)`
* **Dark Gradient:** `linear-gradient(135deg, #1E293B, #0F172A)`

---

## 🔤 TYPOGRAPHY SYSTEM

### Primary Font Family
* **Inter** – Available via Google Fonts
    * `font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;`

### Font Weights
* **Regular (400):** Body text, descriptions
* **Medium (500):** Navigation links, form labels, button text
* **Semibold (600):** Headings, subheadings

### Type Scale (8px Modular System)
| Role | Desktop Size/Weight | Mobile Size | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Display / H1** | `48px / 600` | `32px` | 1.15 | -0.02em |
| **H2** | `32px / 600` | `28px` | 1.2 | -0.01em |
| **H3** | `24px / 600` | `20px` | 1.3 | Normal |
| **Body / Default** | `16px / 400` | `16px` | 1.5 | Normal |
| **Small** | `14px / 400-500` | `14px` | 1.5 | Normal |

---

## 📐 SPACING SYSTEM

* **System:** 8px Base Unit System
* **Values:**
    * `4px` (Micro)
    * `8px` (Extra Small)
    * `12px` (Small)
    * `16px` (Medium / Default Padding)
    * `24px` (Large / Card Padding)
    * `32px` (Extra Large / Grid Gaps)
    * `48px` (2XL / Section Padding)
    * `64px` (3XL)
    * `96px` (4XL / Hero Section Padding)

---

## 🧱 GRID SYSTEM & BREAKPOINTS

### Desktop Layout
* **Columns:** 12
* **Max Width:** 1280px
* **Gutter:** 24px
* **Breakpoints:**
    * `@media (max-width: 640px)`: Mobile
    * `@media (min-width: 641px) and (max-width: 1024px)`: Tablet
    * `@media (min-width: 1441px)`: Desktop

---

## 🧩 COMPONENT STANDARDS

### Border Radius Scale
* **Small:** 8px (inputs)
* **Medium:** 10px (buttons, badges)
* **Default:** 12px (cards, containers)
* **Large:** 16px (modals)
* **Full:** 9999px (pills)

### Transitions
* **Standard Transition:** `transition: all 0.2s ease;`
* **Slow Transition:** `transition: all 0.3s ease;`

### Icon Style
* **Style:** Outlined (2px stroke width)
* **Default Color:** `#64748B` (Gray 500)
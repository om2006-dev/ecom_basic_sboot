---
name: Enigma Design System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#bfcbae'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#89957a'
  outline-variant: '#3f4a34'
  surface-tint: '#7dde00'
  primary: '#ffffff'
  on-primary: '#1b3700'
  primary-container: '#8ffd00'
  on-primary-container: '#3d7100'
  inverse-primary: '#396a00'
  secondary: '#6adbab'
  on-secondary: '#003826'
  secondary-container: '#29a378'
  on-secondary-container: '#003120'
  tertiary: '#ffffff'
  on-tertiary: '#352c45'
  tertiary-container: '#ebddfe'
  on-tertiary-container: '#6a607b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#8ffd00'
  primary-fixed-dim: '#7dde00'
  on-primary-fixed: '#0d2000'
  on-primary-fixed-variant: '#2a5000'
  secondary-fixed: '#87f8c6'
  secondary-fixed-dim: '#6adbab'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005138'
  tertiary-fixed: '#ebddfe'
  tertiary-fixed-dim: '#cec1e1'
  on-tertiary-fixed: '#1f172f'
  on-tertiary-fixed-variant: '#4c425c'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  surface-charcoal: '#121212'
  surface-panel: '#1a1a1a'
  text-primary: '#FFFFFF'
  text-muted: '#888888'
  border-subtle: '#2a2a2a'
typography:
  display-lg:
    fontFamily: Outfit
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is built for a premium gaming e-commerce experience that favors sophistication over typical "gamer" tropes. The brand personality is enigmatic, high-performance, and precise. It targets a discerning audience that values minimalist aesthetics and hardware exclusivity.

The visual style is a fusion of **Minimalism** and **High-Contrast Modernity**. It utilizes a deep, monochromatic foundation to allow high-energy "Acid Emerald" accents to guide user intent. The aesthetic avoids cluttered RGB patterns in favor of structured layouts, generous whitespace, and razor-sharp typography. The emotional response should be one of "stealth luxury"—quiet power that feels both technical and high-end.

## Colors

The palette is anchored in a triple-layered dark mode. The primary background is a "Near-Black" (#0a0a0a), providing maximum contrast for the accent. The "Surface Charcoal" (#121212) serves as the base for main content areas, while "Surface Panel" (#1a1a1a) defines interactive elements and cards.

The primary accent is **Acid Emerald** (#90ff00), a high-vibrancy green used strictly for action-oriented elements like CTAs, pricing, and critical status indicators. A secondary **Deep Emerald** (#229F74) is used for subtle gradients and secondary highlights to add depth. Text remains strictly binary: pure white for headers and primary information, and a muted graphite gray for metadata and descriptions.

## Typography

This design system employs a tiered typographic strategy to balance marketing impact with technical utility.

- **Display & Headlines:** Uses **Outfit**. Its geometric construction feels modern and premium. Headlines should use tight letter-spacing to maintain a "locked-in" technical look.
- **Body:** Uses **Inter**. Chosen for its exceptional legibility on dark backgrounds and its neutral, systematic feel.
- **Technical/Utility:** Uses **JetBrains Mono**. This is reserved for SKU numbers, inventory status, hardware specifications, and pricing prefixes. The monospaced nature emphasizes the "hardware/spec-sheet" aspect of the e-commerce experience.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to ensure product imagery remains cinematic and controlled. A 12-column grid is used with a generous 24px gutter to prevent the interface from feeling cramped.

Large-scale e-commerce sections (like Hero or Featured Product) utilize a "Section Gap" of 120px to create a luxury, gallery-like rhythm. On mobile, the grid collapses to 2 columns for product feeds and a single column for details, with margins reduced to 20px. Horizontal padding within panels and cards should follow a 1.5x ratio relative to vertical padding to emphasize the widescreen cinematic nature of gaming.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Subtle Outlines** rather than traditional drop shadows, which can look "muddy" in deep dark modes.

- **Base Layer:** #0a0a0a (Full immersion).
- **Surface Layer:** #121212 (Primary content areas).
- **Interactive Layer:** #1a1a1a (Cards and Inputs) with a 1px solid border of #2a2a2a.
- **Active State:** Elements may use a very subtle "Acid Green" outer glow (blur: 20px, opacity: 15%) to simulate hardware LEDs. 

Glassmorphism is used sparingly—only for persistent navigation bars and over-image overlays—to maintain the technical clarity of the system.

## Shapes

The shape language is **Soft** but disciplined. A 0.25rem (4px) base radius is applied to smaller components like input fields and buttons to maintain a professional, precision-engineered feel. Larger elements like cards use 0.5rem (8px). 

Avoid fully rounded/pill shapes for primary buttons to distance the brand from "playful" or "casual" mobile aesthetics; instead, use slightly rounded rectangles to reflect the structural design of gaming consoles and PC components.

## Components

### Buttons
- **Primary:** Background #90ff00, text #0a0a0a, heavy weight. No border. On hover, a slight scale-up (1.02x).
- **Secondary:** Transparent background, 1px border of #90ff00, text #90ff00.
- **Tertiary:** Transparent background, white text, no border. Subtle underline on hover.

### Cards
Cards are the primary container for products. Use #1a1a1a background with a 1px #2a2a2a border. Images should be high-contrast with deep shadows. Prices should be displayed in `label-mono` using the primary accent color.

### Input Fields
Fields use the #121212 surface. Borders are #2a2a2a, turning #90ff00 on focus. Placeholder text uses `text-muted`.

### Chips & Badges
Small, rectangular tags with #2a2a2a backgrounds. For "In Stock" or "Exclusive" status, use a small 4px circle indicator of the primary emerald green next to `label-caps` text.

### Navigation
A top-docked bar with a backdrop blur (12px) and 80% opacity of the #0a0a0a background. Links are `label-caps` in white, transitioning to primary green on hover.
---
name: Persian Heritage Boutique
colors:
  surface: '#f1fede'
  surface-dim: '#d2dfbf'
  surface-bright: '#f1fede'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ebf8d8'
  surface-container: '#e6f3d3'
  surface-container-high: '#e0edcd'
  surface-container-highest: '#dae7c8'
  on-surface: '#151e0b'
  on-surface-variant: '#44483d'
  inverse-surface: '#29341e'
  inverse-on-surface: '#e9f5d5'
  outline: '#74796b'
  outline-variant: '#c4c8b9'
  surface-tint: '#486729'
  primary: '#284408'
  on-primary: '#ffffff'
  primary-container: '#3e5c1f'
  on-primary-container: '#afd388'
  inverse-primary: '#aed287'
  secondary: '#7f5700'
  on-secondary: '#ffffff'
  secondary-container: '#ffc565'
  on-secondary-container: '#765100'
  tertiary: '#3d3d38'
  on-tertiary: '#ffffff'
  tertiary-container: '#55544e'
  on-tertiary-container: '#cbc8c1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9eea0'
  primary-fixed-dim: '#aed287'
  on-primary-fixed: '#0e2000'
  on-primary-fixed-variant: '#314f13'
  secondary-fixed: '#ffdead'
  secondary-fixed-dim: '#f6bd5d'
  on-secondary-fixed: '#281900'
  on-secondary-fixed-variant: '#604100'
  tertiary-fixed: '#e5e2da'
  tertiary-fixed-dim: '#c9c6bf'
  on-tertiary-fixed: '#1c1c17'
  on-tertiary-fixed-variant: '#474741'
  background: '#f1fede'
  on-background: '#151e0b'
  surface-variant: '#dae7c8'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md-mobile:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  title-sm:
    fontFamily: IBM Plex Sans
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.5'
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The brand personality is rooted in the intersection of traditional Persian craftsmanship and contemporary Omani luxury. It aims to evoke a sense of quiet indulgence, prestige, and thoughtful gifting. The target audience includes high-net-worth individuals and corporate clients seeking premium confectionery and floral arrangements for special occasions.

The design style is **Minimalist-Luxury**. It prioritizes high-fidelity photography and expansive whitespace to create a "gallery-like" digital experience. By stripping away unnecessary interface clutter, the focus remains on the product—the texture of the sweets and the vibrancy of the arrangements. The aesthetic is inspired by high-end boutique storefronts: spacious, curated, and intentionally slow-paced.

## Colors

The palette is inspired by the lush gardens of Isfahan and the desert sands of Muscat.

*   **Primary (Deep Forest Green):** Used for primary branding, heavy call-to-actions, and structural elements. It conveys stability and heritage.
*   **Accent (Warm Gold):** Reserved for highlights, luxury indicators (like "Premium" tags), and subtle interactive states.
*   **Background (Soft Cream):** The foundation of the UI. It provides a warmer, more organic feel than pure white, reducing eye strain and feeling more "editorial."
*   **Surface (White):** Used for cards and containers to create a subtle lift from the cream background.
*   **Text (Deep Charcoal/Dark Green):** A very dark version of the primary green is used for body text to maintain a softer contrast than pure black while ensuring maximum readability.

## Typography

The typographic system utilizes a high-contrast pairing to signify luxury. 

*   **Playfair Display** is used for all major headings. Its high-contrast strokes and elegant serifs communicate the "Persian Heritage" aspect of the brand.
*   **IBM Plex Sans** provides a technical, clean counterpoint for functional text. It was selected for its exceptional Arabic support, ensuring a seamless bilingual experience for the Muscat market.

For RTL (Arabic) layouts, the line-height should be increased by approximately 10% to accommodate the taller script, and the font weight should be monitored to ensure legibility in the dark green text color.

## Layout & Spacing

This design system follows a **Fluid Grid** model with generous margins to mimic a high-end fashion magazine.

*   **Desktop:** A 12-column grid with a maximum container width of 1280px. Large margins (64px) ensure the content feels focused and central.
*   **Mobile:** A 4-column grid with 20px margins.
*   **Rhythm:** We use a strict 8px baseline grid. Section spacing is intentionally large (120px on desktop) to allow the eye to rest and to signify a transition between different product "collections" or "stories."
*   **RTL Reflow:** When switching to Arabic, the entire grid mirrors. Images that have a directional "flow" should be carefully selected or mirrored if they do not contain text.

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Ambient Shadows** rather than harsh outlines.

*   **Standard State:** Elements like cards sit flat on the cream background with a very subtle 1px border in a slightly darker cream (#EBE7DD).
*   **Hover State:** Interactive elements (Product Cards, Gift Selectors) should lift using a soft, diffused shadow: `0px 20px 40px rgba(62, 92, 31, 0.08)`. This adds a "squishy" tactile feel.
*   **Overlays:** Modals and menus use a high backdrop blur (20px) to maintain the spacious, airy feel even when content is layered.

## Shapes

The shape language is defined by **Pill-shaped** and **Large Rounded** corners. This softens the formal nature of the serif typography and the deep green color palette.

*   **Primary Containers:** Use `rounded-3xl` (24px - 32px) for a modern, friendly, and premium appearance.
*   **Buttons:** Use fully rounded (pill) shapes to differentiate them from the more structural product cards.
*   **Image Masks:** Photography should occasionally use organic, soft-cornered masks to break the rigidity of the grid.

## Components

*   **Buttons:** Primary buttons are Solid Forest Green with White text, pill-shaped. Secondary buttons use a "Warm Gold" outline with 1.5px thickness.
*   **Product Cards:** White background with `rounded-3xl`. The image should occupy the top 70% of the card, utilizing a subtle zoom effect on hover. Product titles are in Playfair Display.
*   **Chips/Tags:** Used for "Occasions" (e.g., Eid, Anniversary). These are small, pill-shaped elements with the Cream background and Forest Green text.
*   **Input Fields:** Minimalist design—only a bottom border (1px) in the secondary green, which transforms into a full pill-shape on focus.
*   **Gift Progress Bar:** A thin, elegant gold line at the top of the interface for "Build Your Own Box" experiences, providing a clear visual path for the user.
*   **Arabic Support:** All components must mirror perfectly. Icons (like "Back" arrows or "Chevron" indicators) must be flipped for the RTL interface.
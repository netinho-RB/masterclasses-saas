---
name: Obsidian Prime
colors:
  surface: '#12131a'
  surface-dim: '#12131a'
  surface-bright: '#383940'
  surface-container-lowest: '#0c0e14'
  surface-container-low: '#1a1b22'
  surface-container: '#1e1f26'
  surface-container-high: '#282a31'
  surface-container-highest: '#33343c'
  on-surface: '#e2e1eb'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e2e1eb'
  inverse-on-surface: '#2f3037'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#12131a'
  on-background: '#e2e1eb'
  surface-variant: '#33343c'
typography:
  display-lg:
    fontFamily: Geist Sans
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Geist Sans
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  body-base:
    fontFamily: Geist Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-sm:
    fontFamily: Geist Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
  mono-code:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 32px
  gutter: 16px
  component-gap: 12px
---

## Brand & Style

This design system is anchored in **Minimalism** with a heavy influence from developer-centric, high-end aesthetics. It prioritizes technical precision, clarity, and a premium "monolith" feel. The target audience includes sophisticated SaaS users and developers who value speed, density, and lack of visual noise. 

The emotional response is one of calm authority and high-performance utility. Visual interest is not generated through color or decorative flourishes, but through the rhythm of typography, the precision of 0.5px borders, and the tactile depth of subtle glassmorphism. Editorial-style imagery provides the only punch of vibrant color, acting as a focal point against the deep, monochromatic interface.

## Colors

The palette is strictly monochromatic with a single functional accent. 
- **Backgrounds:** The primary surface is `#0a0a0a`. Secondary surfaces (cards, modals) use a slightly lighter elevation to create a layered effect.
- **Accents:** Pure white is reserved for primary text and high-priority actions. A specific "Live Green" (`#10b981`) is used exclusively for the 'Iniciar Live' state to provide an unmistakable visual cue for active broadcasting.
- **Subtle Tones:** Greys are sourced from the Zinc scale, providing a neutral, cool-toned foundation that avoids blue-bias, ensuring the "Deep Dark" aesthetic remains pure.

## Typography

The design system utilizes **Geist Sans** for its geometric precision and technical feel. Typography is treated with an editorial hierarchy:
- **Headlines:** Feature tight letter-spacing and high contrast in weight.
- **Body:** Optimized for legibility at 14px, providing a comfortable reading experience against the dark background.
- **Labels:** Used for metadata and micro-copy, often in semi-transparent white (`rgba(255,255,255,0.5)`) to maintain hierarchy.
- **Monospaced Accents:** For technical data or ID strings, Geist Mono is used to reinforce the SaaS/Developer aesthetic.

## Layout & Spacing

The system employs a **Fluid Grid** model built on a 4px baseline. 
- **Structure:** Content is organized into modular sections separated by the standard 0.5px border. 
- **Density:** The layout is compact but "breathable," using generous external margins (32px) and tight internal component spacing (12px-16px).
- **Grid Texture:** A subtle repeating grid pattern (1px dots at 24px intervals) is applied to the background of main content areas to provide a sense of scale and technical precision without distracting from the UI.

## Elevation & Depth

Hierarchy is established through **Low-contrast outlines** and **Tonal layers** rather than traditional shadows.
- **Borders:** Every container and interactive element uses a `0.5px solid rgba(255, 255, 255, 0.1)` border. This creates a "wireframe" elegance that defines shapes in the deep dark background.
- **Surfaces:** Floating elements (dropdowns, modals) use a subtle backdrop-blur (20px) and a slightly lighter background (`#161616`) to appear physically above the base layer.
- **Active State:** Hovering over elements should increase the border opacity to `0.2` and subtly brighten the background fill, creating a tactile response.

## Shapes

The design system uses a consistent **12px radius** for all primary components (cards, inputs, buttons). 
- **Consistency:** This specific radius bridges the gap between sharp-edged "industrial" design and user-friendly "soft" design.
- **Nested Elements:** When elements are nested (e.g., an image inside a card), the inner radius should be reduced to 8px to maintain visual harmony.
- **Small Components:** Minor elements like tags or chips follow a 6px radius to appear distinct from main structural components.

## Components

### Buttons
- **Primary:** Pure white background with black text. No border.
- **Secondary:** Transparent background with the standard 0.5px border and white text.
- **Special (Iniciar Live):** Background color `#10b981` with white text. This is the only high-saturation component in the system.

### Cards
- Background: `#0a0a0a`.
- Border: `0.5px solid rgba(255, 255, 255, 0.1)`.
- Content should be padded by 24px. Images within cards must be high-definition and fill the top half of the container.

### Input Fields
- Background: `rgba(255, 255, 255, 0.03)`.
- Border: `0.5px solid rgba(255, 255, 255, 0.1)`.
- Focus state: Border color transitions to `rgba(255, 255, 255, 0.4)`.

### Lists & Navigation
- Navigation items use a 12px radius highlight on hover.
- Active states are indicated by white text, while inactive states use Zinc-400 (`#a1a1aa`).

### Imagery
- Use "Editorial-style" photography: high contrast, deep shadows, and professional lighting. Imagery should feel like it belongs in a premium magazine.
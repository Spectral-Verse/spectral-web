# Design System

Spectral Web uses a professional, high-contrast dashboard aesthetic.

## Foundations

- **Typography**: Inter (Sans-serif) for all UI text.
- **Colors**: A dark-mode first palette with primary blue accents (`hsl(217, 91%, 60%)`).
- **Spacing**: Consistent 4px grid (e.g., `p-4`, `m-8`, `gap-2`).

## Components

- **Cards**: Used for dashboard stats, vault summaries, and user positions.
- **Status Badges**:
  - `Active`: Green
  - `Paused`: Yellow
  - `Closed`: Red
- **Charts**: Recharts used for allocation pie charts and performance line charts.
- **Forms**: Zod-validated forms with clear error states and transaction previews.

## Accessibility

- Focus rings on all interactive elements.
- Semantic HTML tags (`aside`, `header`, `main`, `nav`).
- High color contrast for text readability.

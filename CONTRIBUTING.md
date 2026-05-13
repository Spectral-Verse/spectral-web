# Contributing to Spectra Web

We welcome contributions! Please follow these guidelines:

## Local Setup

1. Clone the repository.
2. Install dependencies: `npm install`.
3. Configure `.env.local`.
4. Run the development server: `npm run dev`.

## Standards

- **TypeScript**: Use strict typing and avoid `any`.
- **Components**: Use reusable UI primitives from `src/components/ui`.
- **Styling**: Use Tailwind CSS for all styling.
- **Testing**: Add unit tests for logic and E2E tests for new features.

## Accessibility

- Ensure all components are keyboard-accessible.
- Use appropriate ARIA labels and semantic HTML.
- Maintain sufficient color contrast.

## Pull Requests

- Ensure all checks pass: `npm run lint`, `npm run typecheck`, `npm run test`.
- Provide a clear description and screenshots for UI changes.

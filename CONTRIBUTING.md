# Contributing to Spectral Web

We welcome contributions to Spectral Verse! Please follow these guidelines:

## How to Contribute

### Finding Issues to Work On
- Browse the [issues](https://github.com/your-org/spectral-web/issues) page
- Look for labels like `good first issue`, `help wanted`, or `drips-wave` for beginner-friendly or Drips Wave-eligible tasks
- Comment on an issue to let others know you're working on it

### Drips Wave Contribution
This repository participates in [Drips Wave](https://docs.drips.network/wave/). Look for issues labeled `drips-wave` for eligible tasks.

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

1. Create a branch for your changes.
2. Ensure all checks pass: `npm run lint`, `npm run typecheck`, `npm run test`.
3. Submit a PR using the [PR template](.github/PULL_REQUEST_TEMPLATE.md), linking to the issue it addresses.
4. Provide a clear description and screenshots for UI changes.
5. A maintainer will review your PR and provide feedback.

## Communication
- Use issues for bug reports and feature requests
- Use PR comments for discussion about specific changes
- Be respectful and follow our [Code of Conduct](CODE_OF_CONDUCT.md)

## Issue Guidelines
- Check if the issue already exists before opening a new one
- Provide clear steps to reproduce any bugs
- For feature requests, explain the use case and proposed implementation
- Use the appropriate issue template when creating a new issue

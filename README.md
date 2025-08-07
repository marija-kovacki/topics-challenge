# Topics Challenge

A small React + TypeScript application that displays a topics “word cloud” based on a provided dataset. Each topic is rendered as a word whose color and size encode sentiment score and popularity. Clicking a word opens a dialog with additional metadata.

This project is designed to be production-ready at a minimal scale: it uses modern tooling, a11y-minded interaction patterns, type-safe helpers, linting, and automated tests.

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Data model](#data-model)
- [How it works](#how-it-works)
- [Accessibility](#accessibility)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Testing](#testing)
- [Project structure](#project-structure)
- [Design decisions](#design-decisions)
- [Limitations and next steps](#limitations-and-next-steps)
- [Browser support](#browser-support)
- [License](#license)

---

## Features

- Word cloud visualization using text size tiers (6 levels) based on `volume` (popularity).
- Color encoding based on `sentimentScore`:
  - > 60 = green
  - < 40 = red
  - otherwise = gray
- Click any topic to see details (total volume and sentiment breakdown).
- Tooltips on hover with the topic’s name.
- Accessible interactions:
  - Words are keyboard-focusable and triggerable via Enter/Space.
  - Dialog uses proper roles and labels.

## Tech stack

- React 19
- TypeScript
- Vite 7
- Tailwind CSS v4 (utility-first styling)
- React Tooltip
- ESLint (TypeScript + React rules)
- Vitest + React Testing Library (unit and component tests)

## Data model

The app uses a local JSON file `src/data/topics.json`. Each topic (referred to as `Word`) has the following shape:

- `id: string`
- `label: string` (displayed word)
- `volume: number` (popularity; drives font size)
- `type: string`
- `sentiment: { positive?: number; neutral?: number; negative?: number }` (see `src/types/word.ts`)
- `sentimentScore: number` (drives color)
- `burst: number`
- `days: { date: string; volume: number }[]`

Only a subset of these fields is directly used for rendering the word cloud and dialog.

## How it works

- `src/App.tsx` loads the topics from `src/data/topics.json` and passes them to `WordList`.
- `src/components/WordList.tsx`:
  - Renders an accessible “cloud” (flex-wrap list) of topics.
  - Uses helper functions for color and size: `getColor(sentimentScore)` and `getFontSize(volume)`.
  - Shows a tooltip on hover (powered by ReactTooltip).
  - Calls `onWordClick` on click/Enter/Space.
- `src/components/WordDetails.tsx`:
  - Accessible dialog (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).
  - Displays totals and sentiment breakdown, including zero values.
- `src/utils/helpers.ts` contains pure functions. The `Word` type is defined in `src/types/word.ts` and re-exported from `src/types/index.ts`.

## Accessibility

- Word items are implemented as button-like elements
  - Keyboard handlers for Enter/Space
- Dialog:
  - `role="dialog"`, `aria-modal="true"`, `aria-labelledby` targeting the heading.
- Color is not the only way to interact (clicking/hovering provides details).

## Getting started

Prerequisites:

- Node.js 18+ and npm 9+ (recommended)

Clone and install dependencies:

1. git clone <your-repo-url>
2. cd topics-challenge
3. npm install

Run the development server:

- npm run dev
  This will start a local dev server and print the URL.

Build for production:

- npm run build
  This will create a production-ready build in `dist/` folder.

Preview the production build locally:

- npm run preview
  This serves the `dist/` output so you can verify production output.

## Available scripts

- npm run dev — start Vite dev server
- npm run build — type-check and build for production
- npm run preview — preview the production build locally
- npm run lint — run ESLint on the project
- npm run test — run unit and component tests once
- npm run test:watch — run tests in watch mode

## Testing

The project includes tests for:

- Helpers:
  - Threshold logic for color and font-size mappings.
- Components:
  - WordList: rendering, click and keyboard interactions, class mappings.
  - WordDetails: dialog rendering, totals, and sentiment values (including zeros), close interactions.

Testing stack:

- Vitest as the test runner
- @testing-library/react and user-event for DOM and user interactions
- @testing-library/jest-dom for additional matchers

To run tests:

- npm run test
- npm run test:watch

Note: The test environment polyfills `ResizeObserver` to support tooltip libraries in jsdom.

## Project structure

- index.html — entry HTML template
- src/
  - App.tsx — app root
  - main.tsx — React bootstrap
  - index.css — Tailwind import and theme font
  - components/
    - WordList.tsx — word cloud list
    - WordDetails.tsx — details dialog
  - utils/
    - helpers.ts — pure functions
  - data/
    - topics.json — dataset
  - **tests**/ — unit and component tests
- types/
  - word.ts — `Word` type definition (topic shape)
  - index.ts — barrel file re-exporting types
- vite.config.ts — Vite config
- vitest.config.ts — Vitest config and setup
- vitest.setup.ts — global test setup (jest-dom + ResizeObserver mock)
- package.json — scripts and dependencies
- tsconfig\*.json — TypeScript configurations
- eslint.config.js — ESLint configuration

## Design decisions

- Flex-wrap “cloud”: A pragmatic approach using a responsive, accessible layout instead of a complex spatial packing algorithm. This keeps the UI simple, maintainable, and visually readable.
- Tailwind utility classes: Minimizes custom CSS, ensures consistent scales for color and typography, and makes visual adjustments easy.
- TypeScript types: Enforces correctness for dataset access (`Word` type) and helper logic at compile time.
- Accessibility: Built-in support for keyboard interaction and semantic dialog usage.

## Limitations and next steps

- Performance: With much larger datasets consider creating a search field and/or a select element to filter themes by certain parameters.

## Browser support

The project targets modern browsers. Given the original brief’s stats:

- Chrome (62+) — 42%
- Safari (11+) — 23%
- MS Edge (40+) — 14.5%
- Firefox (57+) — 20%
- Other — 0.5%

Modern bundling and Tailwind usage should work well across current versions of Chrome, Edge, Firefox, and Safari. If you need to enforce older browser targets, consider adding an explicit Browserslist and polyfills as needed.

## License

This project is provided as-is for the purpose of the coding challenge. You may adapt and extend it as required.

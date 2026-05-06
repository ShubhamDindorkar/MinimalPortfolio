# Minimal Portfolio UI

A high-end, minimalist portfolio component library inspired by Apple's design aesthetic. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Hero Section**: Premium editorial hero section with background image and smooth typography.
- **Main Content**: Structured layout for projects, services, and partners.
- **Smooth Scrolling**: Integrated with Lenis for a high-end feel.
- **Tailwind Native**: Fully customizable using Tailwind CSS.

## Installation

```bash
npm install minimal-portfolio-ui-kit
```

## Usage

```tsx
import { Hero, MainContent } from 'minimal-portfolio-ui-kit';
import 'minimal-portfolio-ui-kit/dist/style.css'; // If styles are separate

function App() {
  return (
    <div>
      <Hero />
      <MainContent />
    </div>
  );
}
```

## Development

1. Clone the repository.
2. Install dependencies: `npm install`.
3. Run dev server: `npm run dev`.
4. Build library: `npm run build`.

## License

MIT

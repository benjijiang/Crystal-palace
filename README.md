# Personal Studio / UI Crystal Palace

A personal website shaped like a living digital studio: a place to introduce the person behind the work, collect projects and notes, and explore delightful interfaces. The “UI Crystal Palace” is not a separate demo gallery; it is the experimental wing of the same personal space.

## Purpose

The site should create a memorable sense of meeting a person through their work rather than reading a conventional résumé page. It will:

- Present selected work, interests, writing, and ways to connect.
- Provide a long-term home for UI experiments and visual studies.
- Make exploration feel tactile and intentional without hiding essential information.
- Balance personal expression with clarity, accessibility, and performance.
- Remain maintainable as the site grows from a small profile into a broader body of work.

The goal is not to lock the site into one visual trend. Its identity should be able to mature with its owner and its content.

## Creative direction

The current direction is a restrained studio atmosphere: nuanced light and shadow, a simple color language, and a tension between traces of time and a sense of the future. These are guiding qualities rather than a fixed design system. Typography, color, texture, motion, and composition may evolve as long as they support the site's purpose and feel coherent.

## Goals

- Build a distinctive personal site and a growing gallery of polished UI experiments.
- Explore motion, depth, light, typography, material, and unusual interactions.
- Keep every experience responsive and keyboard-friendly.
- Respect reduced-motion preferences and preserve sensible fallbacks.
- Make the collection easy to browse and deploy as a static site.

## Planned structure

```text
.
├── public/            # Shared static assets
├── src/               # React application and site content
├── CLAUDE.md          # Instructions for AI-assisted development
└── README.md
```

## Design principles

1. **One memorable idea per experiment.** Prefer a focused, polished effect over a crowded demo.
2. **Progressive enhancement.** The core content should remain usable when an effect is unsupported.
3. **Performance is part of the effect.** Avoid unnecessary layout work, large assets, and unbounded animations.
4. **Accessibility is a feature.** Include semantic markup, visible focus states, sufficient contrast, and reduced-motion behavior.
5. **Content establishes the hierarchy.** Effects should frame the person's work, not compete with it.
6. **Share the craft.** Document the key technique and important trade-offs near each experiment.

## Local preview

The site uses React, TypeScript, Vite, and authored CSS.

```bash
npm install
npm run dev
```

Additional checks:

```bash
npm run format:check
npm run typecheck
npm run build
```

## Deployment

The project is intended to remain compatible with GitHub Pages. Vite currently emits a static build with relative asset paths to `dist/`; a deployment workflow can be added when the repository location is known.

## Contributing

New work should strengthen the personal site's content or its experimental character. Experiments must be self-contained, clearly named, responsive, and tested in current desktop and mobile browsers. Add a short explanation of the visual technique and any browser limitations.

## License

No license has been selected yet. All rights are reserved until a license file is added.

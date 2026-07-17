# CLAUDE.md

## Project

This repository is a personal studio website and the home of UI Crystal Palace, its experimental interface gallery. The primary purpose is to express the owner's identity through selected work, notes, and crafted interactions—not merely to collect visual demos.

Keep the production output compatible with static hosting on GitHub Pages.

## Creative direction

- Aim for a restrained studio sensibility with nuanced light and shadow and a simple color language.
- Explore the relationship between traces of time and a sense of the future.
- Treat this direction as an atmosphere, not a fixed palette, component kit, or visual formula.
- Let real personal content determine hierarchy and pacing.
- Prefer a few carefully resolved moments over continuous spectacle.

The visual language should be allowed to evolve. Do not hard-code subjective style notes into rigid project-wide rules unless repeated implementation proves they are durable.

## Working agreements

- Keep each experiment focused on one primary visual or interaction idea.
- Prefer small, composable modules over shared abstractions created too early.
- Do not introduce or replace the project-wide framework without documenting the reason.
- Keep dependencies intentional; use platform APIs when they are sufficient.
- Use semantic HTML and support keyboard navigation.
- Provide visible focus states and sufficient color contrast.
- Honor `prefers-reduced-motion` and avoid essential information conveyed only by animation.
- Make layouts responsive and usable with touch, mouse, and keyboard input.
- Pause or reduce expensive animation when it is off-screen or the page is hidden.
- Use relative URLs and repository-aware base paths so production builds work on GitHub Pages.

## Experiment conventions

- Place standalone explorations under `experiments/<effect-name>/`.
- Use descriptive kebab-case names.
- Keep experiment-specific code and assets together.
- Include a short README when the technique, controls, or browser support is not obvious.
- Avoid changing unrelated experiments while adding a new one.

## Quality checks

Before considering work complete:

1. Run the repository's formatter, linter, tests, and production build when those tools exist.
2. Check the affected page at narrow and wide viewport sizes.
3. Check keyboard interaction and reduced-motion behavior.
4. Verify that browser console output has no new errors.
5. Update documentation when commands, structure, or browser requirements change.

## Project documentation

Keep `README.md` accurate as the stack evolves. Record installation, development, testing, build, and deployment commands as soon as they are introduced.

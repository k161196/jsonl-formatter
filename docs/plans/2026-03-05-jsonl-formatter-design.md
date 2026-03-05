# JSONL Formatter Design

## Scope

Build a minimal Next.js web app:

- Left pane: user pastes/edits JSONL.
- Right pane: formatted JSON sections per input line.
- Validate line-by-line with line-number errors.
- Fast client-side operation, no backend.
- SEO basics for discoverability.
- GitHub Pages deployment via `gh-pages`.

## Design choices

1. Parser utility in `src/lib/jsonl.ts`
- Single pure function `parseJsonl(input)`.
- Split by newline.
- Allow final trailing empty line.
- Parse each line with `JSON.parse`.
- Return per-line validity, formatted output, and errors.

2. UI in `src/app/page.tsx`
- Client-rendered to support live editing.
- Two panes in responsive grid.
- Summary badge: valid/invalid counts.
- Per-line output cards on the right.

3. Formatting model
- Use `JSON.stringify(parsed, null, 2)` to mirror common JSON formatter behavior.

4. SEO model
- Metadata in `src/app/layout.tsx`.
- JSON-LD `WebApplication` block in page.

5. Deployment model
- Next static export (`output: "export"`).
- Publish `out/` to `gh-pages` branch via GitHub Actions and local `npm run deploy`.

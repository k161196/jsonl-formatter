# JSONL Formatter

Fast JSON Lines validator + formatter in Next.js.

## Features

- Left pane: editable JSONL input.
- Right pane: formatted JSON per line (`JSON.stringify(..., null, 2)` style).
- For large string fields, hover the key in JSON output to reveal `View Markdown` popup button.
- JSONL validation: line-by-line parse with line-numbered errors.
- Final trailing empty line allowed (matches jsonlines validator behavior).
- SEO-friendly metadata + schema.org `WebApplication` markup.
- Open Graph + Twitter metadata included.
- Static export ready for GitHub Pages (`gh-pages` branch).

## Local dev

```bash
npm install
npm run dev
```

## Quality gate

```bash
npm run lint
npm run test
npm run build
```

## Deploy to GitHub Pages

### Manual

```bash
export GITHUB_REPOSITORY=your-user/your-repo
npm run deploy
```

This builds to `out/` and publishes to the `gh-pages` branch.

### CI

Workflow: `.github/workflows/deploy.yml`

- Trigger: push to `main`
- Action: build static site + publish `out/` to `gh-pages`

## Behavior references used

- JSONL validation model from `jsonlines.org` validator source:
  `https://github.com/wardi/jsonlines/blob/main/javascripts/validator.js`
- JSON formatting model from `jsonformatter.org` (`$.parseJSON` + `JSON.stringify`)
  in `https://jsonformatter.org/dist/4.1/js/jsontools-min.js`

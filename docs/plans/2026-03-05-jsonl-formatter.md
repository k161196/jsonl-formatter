# JSONL Formatter Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a fast, minimal Next.js app to validate JSONL and show formatted JSON per line.

**Architecture:** Keep parse/validation logic in a pure helper module and keep UI logic in a client page component with derived state via `useMemo`. Export statically and deploy to `gh-pages`.

**Tech Stack:** Next.js 16, React 19, TypeScript, Vitest, GitHub Actions.

---

## Subtask Checklist

- [x] Scaffold Next.js app.
- [x] Add failing parser tests first.
- [x] Implement parser helper to pass tests.
- [x] Build 2-pane UI and summary/errors.
- [x] Add SEO metadata and JSON-LD.
- [x] Configure static export + `gh-pages` deploy.
- [x] Run lint, tests, build.

### Task 1: Parser behavior (TDD)

**Files:**
- Create: `src/lib/jsonl.test.ts`
- Create: `src/lib/jsonl.ts`

**Step 1: Write the failing test**
- Add tests for:
  - valid JSONL lines parse and format
  - trailing newline accepted
  - empty middle line invalid
  - CRLF support
  - line-specific parse errors

**Step 2: Run test to verify it fails**
- Run: `npm test`
- Expected: module/function missing failure.

**Step 3: Write minimal implementation**
- Implement `parseJsonl` with line split + parse + summary counters.

**Step 4: Run test to verify it passes**
- Run: `npm test`
- Expected: all parser tests pass.

### Task 2: UI + SEO

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/page.module.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`

**Step 1: Render UI**
- Left textarea input.
- Right output cards per line.
- Summary with valid/invalid counts.

**Step 2: Wire parser**
- Parse deferred input.
- Render formatted JSON or error message per line.

**Step 3: Add SEO**
- Metadata in layout.
- JSON-LD in page.

### Task 3: Deploy pipeline

**Files:**
- Modify: `next.config.ts`
- Modify: `package.json`
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md`

**Step 1: Export-ready config**
- Enable static export and GitHub Pages base path behavior.

**Step 2: Deploy scripts**
- Add `predeploy` and `deploy` scripts using `gh-pages`.

**Step 3: CI publish**
- Add action to build and publish `out/` to `gh-pages`.

### Task 4: Verification

**Step 1: Lint**
- Run: `npm run lint`

**Step 2: Test**
- Run: `npm run test`

**Step 3: Build**
- Run: `npm run build`

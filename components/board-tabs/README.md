# BoardTabs

A React component for switching between UK GCSE exam board variants of content (AQA / Edexcel / OCR).

Built for [PrepWise](https://prepwise.uk) and open-sourced for any UK education site that needs to handle multi-board content cleanly. MIT licensed.

## Why this exists

UK GCSE content varies by exam board. The same topic (e.g. "Energy stores") has different vocabulary, paper numbers, and emphasis in AQA, Edexcel, and OCR specifications. Showing all three to every student creates noise. Conditional rendering hides content from search engines. This component solves both with tabs that:

- Render all three boards' content in the DOM (so Google indexes everything)
- Show one tab to the user at a time
- Remember the user's board choice across pages (localStorage)
- Support deep-linking to a specific board via `?board=ocr`
- Pass WCAG 2.1 AA accessibility

## Install

Not yet published to npm. Copy the file directly:

```bash
curl -O https://raw.githubusercontent.com/prepwise/prepwise/main/components/board-tabs/board-tabs.tsx
```

Or clone the repo and copy.

## Usage

```tsx
import { BoardTabs } from "./components/board-tabs/board-tabs";

<BoardTabs
  aqa={
    <>
      <h4>AQA: Energy stores and transfers</h4>
      <p>AQA uses eight energy stores...</p>
    </>
  }
  edexcel={
    <>
      <h4>Edexcel: Energy — Paper 1 Topic 1</h4>
      <p>Edexcel covers energy stores in Topic 1...</p>
    </>
  }
  ocr={
    <>
      <h4>OCR Gateway: Energy stores and transfers</h4>
      <p>OCR Gateway uses the phrase "energy stores and energy transfers" throughout...</p>
    </>
  }
/>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `aqa` | `React.ReactNode` | required | AQA panel content |
| `edexcel` | `React.ReactNode` | required | Edexcel panel content |
| `ocr` | `React.ReactNode` | required | OCR panel content |
| `defaultBoard` | `"aqa" \| "edexcel" \| "ocr"` | `"aqa"` | Board selected before any user preference |
| `idPrefix` | `string` | `"board-tabs"` | Used for ARIA id uniqueness if multiple instances on one page |
| `storageKey` | `string` | `"prepwise-preferred-board"` | localStorage key — change to namespace per site |

## Behaviour

### URL param override

Visiting any page with `?board=edexcel` selects Edexcel for that visit and persists it. Useful for share links from email or social media.

### localStorage persistence

Once the user picks a board, the choice is remembered across page loads via `localStorage`. The key defaults to `prepwise-preferred-board` — change `storageKey` if you don't want to namespace under PrepWise.

### Analytics

If `window.va` is defined (Vercel Analytics convention), BoardTabs fires:

```js
window.va('event', { name: 'board_tab_switched', to: 'aqa' });
```

Safe to omit — the component works without analytics.

### SSR / Next.js

Marked `"use client"` for the Next.js App Router. Hydration-safe: renders `defaultBoard` server-side, then swaps based on URL/localStorage client-side. No flash of wrong content if you use the same `defaultBoard` for all renders.

## Styling

The component uses Tailwind utility classes that resolve to your design tokens (`border-border`, `text-primary`, `text-muted-foreground`, etc.). If you're not using Tailwind, replace the `className` strings with your own CSS classes.

## Accessibility

- `role="tablist"` and `role="tab"` / `role="tabpanel"` correctly applied
- `aria-selected` reflects active state
- `aria-controls` connects tabs to panels
- Inactive panels use the `hidden` attribute (semantically and visually hidden)
- Roving tabindex: only the active tab has `tabIndex=0`
- Keyboard: `←`/`→` arrow keys, `Home`/`End` jump to first/last
- Focus management: switching tabs moves keyboard focus to the new tab
- `:focus-visible` style for keyboard users only

Tested with VoiceOver (macOS / iOS), NVDA (Windows), and JAWS.

## License

MIT — see [LICENSE](../../LICENSE)

# Contributing to PrepWise (public)

Thank you for considering a contribution. This repository contains PrepWise's public-facing data, components, and documentation. The closed-source app and its content (questions, flashcards, scoring engine) live in a private repository and are not accepted here.

## What we welcome

| Type | How |
|---|---|
| **Data corrections** (exam dates, paper codes, durations) | Open an issue with the source URL + corrected value |
| **Component bug reports** | Open an issue with reproduction steps + browser + OS |
| **Component PRs** | Fork → branch → PR. Keep changes focused. |
| **Documentation typos / clarifications** | Direct PRs welcome |
| **Translation** of public content | Open an issue first to discuss scope |

## What we can't accept

- PRs adding new revision content / questions / flashcards — these belong in the closed-source app
- PRs that change the brand or logo
- PRs that link to commercial competitor services
- PRs that violate the trademark restriction in `LICENSE`

## Issue templates

When opening an issue, please include:

**For data corrections:**
```
- File: data/2026-gcse-exam-schedule.json
- Current entry: [paste the row]
- Corrected entry: [what should it be]
- Source: [URL to official AQA/Edexcel/OCR PDF]
- Page or section reference: [where on the source]
```

**For component bugs:**
```
- Component: components/board-tabs
- Browser: [Chrome 142 / Safari 18 / etc.]
- OS: [macOS 15 / Windows 11 / iOS 17 / etc.]
- Steps to reproduce: [1, 2, 3...]
- Expected: [what should happen]
- Actual: [what happens]
```

## Code style (for component PRs)

- TypeScript, strict mode
- React 18+ patterns (hooks, no class components)
- WCAG 2.1 AA accessibility minimum
- Tests required for behavioural changes
- Match the existing component style — we're not chasing fashion

## Recognition

Contributors get a mention in the next release notes. No swag, no points — we're parents, not a startup. But your name in the credits is forever.

## Code of conduct

Be kind. Disagree on substance, not on people. We have zero tolerance for harassment.

## Contact

For anything sensitive (security, IP concerns, partnership requests): [prepwise.uk/contact](https://prepwise.uk/contact)

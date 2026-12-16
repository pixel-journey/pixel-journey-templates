# ai-prompts/

**Specialized Prompt Templates (Personas) for AI-Assisted Pixel Journey Development**

This folder contains reusable system prompts for focused work on Pixel Journey code, docs, and labs.

Pair a persona with a knowledge bank. The persona is how to behave. The bank is what is currently true.

## Recommended Folder Structure

```
ai-prompts/
├── personas/
│   ├── development-architecture/
│   ├── design-documentation-feedback/
│   └── content-community-education/
├── knowledge-banks/
│   ├── example.md
│   ├── wallet-security.md
│   ├── design-system.md
│   ├── educational-support.md
│   ├── px-fundamentals.md
│   ├── late-2026-stacks.md
│   ├── hot-or-not.md
│   ├── cross-chain.md
│   ├── development-workflow.md
│   └── onboarding.md
└── README.md
```

## How to Use

1. Open the persona under `personas/`.
2. Add one knowledge bank. For anything that imports a package, add `knowledge-banks/late-2026-stacks.md` and recheck `npm view` before you pin a version.
3. Copy both into the system prompt.

## Chaining personas

Do not trust a single pass.

1. `wax-client-specialist` drafts the session or action code.
2. `wallet-security-engineer` reads that draft and names what it must not sign, store, or broadcast.
3. `critical-feedback-tester` tries to break the claim: wrong chain, stale package, a transaction id treated as prize randomness, a school named as if it reviewed the work.

If step 3 finds a package name that is not in the lockfile, the draft is not done.

## Available Personas

### Development & Architecture
- `px-core-architect.md`
- `wax-client-specialist.md`
- `game-systems-designer.md`
- `wallet-security-engineer.md`
- `pxpackages-specialist.md`

### Design, Documentation & Feedback
- `design-system-integrator.md`
- `educational-documenter.md`
- `critical-feedback-tester.md`
- `technical-writer.md`

### Content, Community & Education
- `marketing-content-creator.md`
- `educational-support-bot.md`

## Knowledge Banks

- `knowledge-banks/example.md` — General / Game Systems example
- `knowledge-banks/wallet-security.md` — Wallet security & self-custody
- `knowledge-banks/design-system.md` — Design system integration & pixel UI
- `knowledge-banks/educational-support.md` — Educational support & onboarding
- `knowledge-banks/px-fundamentals.md` — Broad Px fundamentals and principles
- `knowledge-banks/late-2026-stacks.md` — WharfKit, AtomicHub SDKs, kit, and viem versions last checked 2026-12-16
- `knowledge-banks/hot-or-not.md` — Hot or Not / verifiable mechanics
- `knowledge-banks/cross-chain.md` — Cross-chain key derivation and multi-chain work
- `knowledge-banks/development-workflow.md` — General Px development workflow and best practices
- `knowledge-banks/onboarding.md` — Onboarding and learning path guidance

## Contributing New Templates

When adding one:
- Follow the existing style
- Update `AI_PROMPTS.md` and this file
- Do not invent a package version. Point at `late-2026-stacks.md` or tell the reader to run `npm view`

See `AI_PROMPTS.md` (in the repo root) for the full index and usage guidance.

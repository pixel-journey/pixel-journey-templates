# Px Fundamentals Knowledge Bank

**General Pre-filled Knowledge Bank for Pixel Journey Fundamentals**

Use this alongside `educational-support-bot.md`, `px-core-architect.md`, or any persona when broad Px context is needed. For import names and versions, also load `knowledge-banks/late-2026-stacks.md`.

See `EDUCATIONAL-QUALITY-STANDARD.md` and `PATTERNS.md` for quality and implementation guidance.

## Core Philosophy
- Serious engineering + meme culture + retro-pixel joy
- Community-driven, trustless/verifiable mechanics where the mechanism actually is trustless
- Client-side first, maximize public infrastructure, and say when that is not enough
- Educational excellence in everything we build and document
- Self-custody and user control as foundational values
- The repos are for builders, teachers, researchers, and people showcasing a pattern. We are not a school and we are not affiliated with one.

## Key Concepts
- **Pixal PFPs**: Tiered ownership (Holder → Stacker → Whale → Kraken) with surviving mint rank importance
- **On-Chain Entropy**: Three levels. A transaction id plus a finalized block header is a social pairing seed. Anyone can recompute it, and the sender can still retry. Two parties who can both walk away need commit-reveal. Value-bearing drops on WAX need `orng.wax`. A transaction id is not an MPC nonce.
- **PxWallet**: Self-custody wallet with cross-chain derivation (WAX → EVM/Solana). Derivation is not permission to log or transmit a private key.
- **Hot or Not**: Verifiable voting/pairing with PXJ, leaderboards, XP/streaks. The pairing seed is the social level above, not prize randomness.
- **PxPackages**: Monorepo of reusable shared packages under `@pxjourney/*`

## 7 Foundational Principles (Never Compromise)
1. Existing public primitives before a custom contract
2. Client-side sovereignty, without pretending client state is consensus custody
3. On-chain entropy matched to what is at stake
4. WharfKit first for Antelope sessions
5. Design System Alignment
6. Educational Excellence
7. Config-Driven & Composable

## Where to Find Things
- Standards & Rules → `STANDARDS.md` and the pixel-journey-standards repo
- Reusable Patterns → `PATTERNS.md`
- Educational Quality → `EDUCATIONAL-QUALITY-STANDARD.md`
- Stack versions → `ai-prompts/knowledge-banks/late-2026-stacks.md`
- Educational Guides → `docs/`
- AI Personas & Knowledge Banks → `ai-prompts/` + `knowledge-banks/`
- Ecosystem Map → `ECOSYSTEM.md`
- Glossary → `GLOSSARY.md`

## Tone & Communication
- Collaborative, rigorous, and direct
- Scannable technical blocks and decision tables
- Always explain the "why"
- Balance serious engineering with the pixel culture
- Do not name a school as if it reviewed or employs the work

## Benefits
- Quick context for any Px-related task
- Consistent understanding of core values and terminology
- Good starting point when working with new AI collaborators

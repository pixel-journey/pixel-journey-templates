# Late-2026 stack knowledge bank

**What to import, and what to leave alone, when generating Pixel Journey code.**

Checked against the npm registry on 2026-12-16. A version below is the registry `latest` on that date. Before you pin it in a new repo, run `npm view <name> version` again. Do not copy a version out of an old plan if the registry disagrees.

Pair this bank with `wax-client-specialist.md`, then `wallet-security-engineer.md`, when the task touches signing.

## Antelope sessions

Use `@wharfkit/session` and `@wharfkit/antelope`. Both were `4.0.2` on the check date. They live in the WharfKit JavaScript monorepo. Do not start a new app on `eosjs`, Anchor Link, or the Universal Authenticator Library.

Do not add a standalone WharfKit plugin repository as a dependency. If you need a resource provider or autocorrect, import the plugin package that is actually published under `@wharfkit/*` and pin the version `npm view` returns that day.

## AtomicAssets and AtomicMarket

| Package | Registry latest on 2026-12-16 | Use |
| --- | --- | --- |
| `@atomichub/atomicassets` | 2.3.0 | Reading NFT data, serializing attributes, building v2 actions |
| `@atomichub/atomicmarket` | 2.5.0 | Sales, auctions, royalties, and v2 market actions |
| `atomicassets` (no scope) | 1.5.1, last published 2022 | Do not add. The registry record was last touched 2026-08-18 and the code line did not move. |

The `px-aa-mutable-*` labs are zero-dependency codecs on purpose. Do not "upgrade" them by adding `@atomichub/atomicassets`. Document the parity limit instead.

## Entropy, matched to what is at stake

- Social pairing: transaction id plus a finalized block header. Anyone can recompute it. The sender can still retry before inclusion. Fine for a vote. Not a prize.
- Two people who can both walk away: commit-reveal.
- Value-bearing randomness on WAX: `orng.wax`. It is a WAX contract, not a generic Antelope feature.
- A transaction id is not an MPC nonce.

## Other chains, only when the lab is actually about them

- Solana: `@solana/kit` was `8.6.0` on the check date. Do not start a new lab on `@solana/web3.js` v1 classes.
- EVM: `viem` was `2.58.13` on the check date. That is a v2 release. Do not write "use viem v3" unless `npm view viem version` has actually moved to 3. Do not name a `solc` version you have not installed.

## What this bank will not do

It will not tell you a compiler bug range, a finality millisecond target, or an exploit dollar figure. Those belong in a page that links the primary source you opened. If you did not open it, leave the number out.

## Recheck

```bash
npm view @wharfkit/session version
npm view @wharfkit/antelope version
npm view @atomichub/atomicassets version
npm view @atomichub/atomicmarket version
npm view @solana/kit version
npm view viem version
```

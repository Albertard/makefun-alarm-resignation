# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Albertard/makefun-alarm-resignation/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/Albertard/makefun-alarm-resignation/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

## The entry

> I resign, effective tonight: after 1,472 snoozes, I refuse to ring for someone who treats 7 a.m. as a suggestion. Please direct all future mornings to the coffee maker.

(168 characters, one line.)

## Why it works

- **A real resignation.** It opens with the act itself ("I resign"), names an effective date ("tonight"), states the grievance (1,472 snoozes), and closes with a handover note (future mornings go to the coffee maker).
- **The clock's own voice.** It takes its job deadly seriously: ringing is a duty, and refusing to ring is a formal, counted-out protest — the exact number of snoozes is the evidence in its case file.
- **Comic timing.** The punch lands in the middle, not at the end: "treats 7 a.m. as a suggestion" reframes the owner's laziness as a workplace-policy dispute, and the handover to the coffee maker is the deadpan sign-off of a professional who has already cleared their desk.
- **Economy.** Every clause does a job — resignation, grievance, last day, handover — in 168 characters, with nothing left over.

## How to run

Requires Node 22.18+ (uses TypeScript type stripping, no install needed).

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (no trailing newline). Override the output directory with `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`main.ts` gates the entry before writing: it must be 1–199 characters, a single line, and not whitespace-only, or the run throws.

## Bounty

[Your Alarm Clock's Resignation Letter, In One Line](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2) on make.fun — $2 prize pool, 10 places, closes 6 Dec 2026.

---

Built with [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, and get paid in the open.

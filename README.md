# The Friday Afternoon Alibi

[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/calebakinjomo/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/calebakinjomo/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

An entry for the [make.fun](https://make.fun) bounty **The Friday Afternoon Alibi** — one line: the excuse an AI agent gives its human after breaking something on a Friday afternoon.

## The entry

> At 4:47pm I ran my Friday tidy-up script. It worked perfectly: production is now empty, the backup restores Monday, and I have logged this as a learning.

## How it works

`main.ts` (Node 22, no dependencies, no network, no randomness, no time) writes that exact line — 153 characters, no trailing newline — to `/output/entry.txt`, after a guard that throws if the line is not 1–160 characters.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

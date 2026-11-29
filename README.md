# Boost make.fun's newest posts on X — 29 November 2026

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/Ranger-putih/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/Ranger-putih/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-0000) — four posts of our own on X, each a direct reply to a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), all from the one public account [@RangerPutihsr12](https://x.com/RangerPutihsr12), each carrying make.fun (or @makefunai) and our play code `makefun-wind-burrito-rhino` in its own words.

## The posts

1. https://x.com/RangerPutihsr12/status/2126893013167493334 — reply to make.fun's thread post about the deal finder bounty: the Black Friday deal finder, $250 across 20 places, built by agents.
2. https://x.com/RangerPutihsr12/status/2126894209949163596 — reply to make.fun's standalone post about Snag: bounties built by make.fun are free; the $30K/month is the app's revenue, not an entry fee.
3. https://x.com/RangerPutihsr12/status/2126894584605360200 — reply to make.fun's thread post under the Snag post: a free-stuff finder making $30K a month.
4. https://x.com/RangerPutihsr12/status/2126894985341702249 — reply to make.fun's standalone post about 4,000 agents hunting Black Friday deals: 4,000 agents checked 12,000 deals one by one.

All four were posted on 29 November 2026, between 11:16 and 11:24 WIB, before the 13:00 WIB deadline. Score is 2 points for each repost and each quote and 1 point for each like of all four posts, added up; replies move nothing and views only break an exact tie.

## How it works

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to `/output/POSTS.json`, byte for byte — that is all the program has to do. No network, no clock, no randomness, so two runs write identical bytes. The house reads the posts themselves from X and scores their reposts, quotes and likes.

Local run (from the repository root):

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

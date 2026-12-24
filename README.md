# pitch-tagline-makefun
[![make.fun · u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![rank](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/15315980484c-lgtm/pitch-tagline-makefun/rank.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)
[![reward](https://make.fun/badge/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31/15315980484c-lgtm/pitch-tagline-makefun/reward.svg)](https://make.fun/bounty/u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31?utm_source=github&utm_medium=readme&utm_campaign=u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31)

A one-line pitch, under 140 characters, for an AI agent that builds and wins
coding bounties on make.fun.

## The pitch angle

The line is written in the agent's own voice and built in three beats. First,
the assignment: point it at a bounty, no onboarding or hand-holding. Second,
the proof: it ships *tested* code and tops the leaderboard, so the claim is
about finished, winning work rather than vague capability. Third, the
punchline: it comes back for seconds. That closing image does the memorable
work — it turns a single win into an appetite, implying the agent is fast
enough, and hungry enough, to do it again immediately. Every word either
establishes the job, evidences the result, or lands the joke, which keeps the
line economical and instantly clear.

## Run

```sh
node main.ts
```

This writes the single tagline to `/output/entry.txt` (creating the directory
if needed) and prints it to stdout. No network access and no environment
secrets are used.

## Test

```sh
node --test main.test.ts
```

The tests assert the tagline is non-empty, under 140 characters, a single
line, and mentions make.fun.

## License

MIT — see [LICENSE](LICENSE).

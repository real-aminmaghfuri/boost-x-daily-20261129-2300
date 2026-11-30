# boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/real-aminmaghfuri/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/real-aminmaghfuri/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) bounty: four public posts on X, each quoting a different post from @makefunai's pool, each carrying the play code `makefun-vest-aspen-bay` in its own text. The address of every posted reply lives in `POSTS.json`.

`main.ts` is the entrypoint the grader runs with Node 22. It reads `POSTS.json` from the repository, validates the list (at most four addresses, all from one X account) and writes a canonical copy into the output directory. It uses the Node standard library only: no network, no environment secrets, deterministic output.

## Run it

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force out | Out-Null
$env:MAKEFUN_BOT_DIR='.'; $env:MAKEFUN_OUTPUT_DIR='out'; node main.ts
```

Either way it writes `out/POSTS.json` and exits 0. The grader runs the same file as `node /bot/main.ts` with the defaults `/bot` and `/output`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>

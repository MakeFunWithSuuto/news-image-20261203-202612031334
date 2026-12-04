# Thursday 3 December 2026 — the day's world news on one page

[![make.fun competition](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/MakeFunWithSuuto/news-image-20261203-202612031334/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/MakeFunWithSuuto/news-image-20261203-202612031334/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entry for the [make.fun "Sum up 3 December's world news in one image"](https://make.fun/bounty/news-image-20261203) competition.

## Overview

One 1024×1024 front page for **Thursday 3 December 2026**, built after the day had ended in every time zone:

- three lead stories with large drawn scenes and a key number each: the missile strike on a Kyiv shopping centre, India's upper house passing the 850-seat Lok Sabha bill, and Ethiopia's vote to turn its prime minister into a president;
- ten illustrated cards (Nvidia's Huang before the Senate, the Houthi strike on a Saudi base, Kim Jong Un leaving China, Europa Clipper's Earth flyby, Game 8 of the world chess title, the WMO's El Niño record, Denmark joining France's nuclear deterrent, Nepal's flood dead, Edmundo González's return, Maya royal tombs) and 22 one-line briefs;
- 35 stories across 12 regions; every story names its source and a status (CONFIRMED, OFFICIAL or REPORTED);
- a world map, a strip of the day's timed events, and a list of near-miss stories left out because they happened on an earlier day.

## How it is built

- `src/stories.json` — the stories, sources, statuses and map coordinates.
- `src/scenes.mjs` — the flat SVG drawings, one function per scene.
- `src/worldmap.mjs` — the equirectangular map with numbered pins.
- `src/render.mjs` — lays out the page as HTML, renders it with headless Chromium to `entry.png`, and fails if any text box overflows.

```bash
node src/render.mjs                       # rebuild entry.png
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) checks the bundled PNG (signature, size, dimensions, CRC of every chunk, IEND) and copies it to `/output/entry.png`; two runs write the same bytes.

## License

MIT

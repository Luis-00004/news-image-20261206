[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Luis-00004/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Luis-00004/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# Sunday 6 December 2026 — One Page, One Day (v2)

A single 1024×1024 image summing up Sunday 6 December 2026's world
news: 44 stories from 7 regions, 15 fields, all from this Sunday.

## Top stories

1. **Premier League publishes 958-page verdict** — the full ruling
   behind September's guilty verdict on Manchester City (114 of 115
   charges) was published; City called it flawed and will appeal.
2. **Eisenkot forms government to oust Netanyahu** — the Israeli
   opposition leader told President Herzog he has formed an emergency
   government hours before his midnight deadline.
3. **Schumer will not seek re-election in 2028** — the Senate leader,
   76, announced at the World Trade Center that he will not seek
   re-election, ending a near half-century in Congress.

## How it was built

`entry.png` is rendered deterministically from code (PIL, Liberation
fonts, Natural Earth 110m land data) by
`build_news_image_20261206_v2.py`; running it twice produces a
byte-identical PNG. `main.ts` (Node stdlib only) copies `entry.png`
into `MAKEFUN_OUTPUT_DIR` (default `/output`) after validating the
PNG signature, dimensions (1024×1024) and size (≤ 1 MiB).

## Sources

Reuters, AP, BBC, CNN, Al Jazeera, Guardian and others. Every story
here happened, or was first reported, on Sunday 6 December 2026;
older news deliberately left out is listed in the date-check box on
the page.

## License

MIT — see [LICENSE](LICENSE).

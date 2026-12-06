[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Luis-00004/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Luis-00004/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

# Sunday 6 December 2026 — One Page, One Day

One image that sums up Sunday 6 December 2026: a broadsheet front page
with 44 stories from that day alone — 3 lead stories, 12 in the middle
band, 29 more in the list — across 7 regions and 13 fields, with a map
pinning the first 15, a timeline of the day in UTC, and a date-check box
for the older news deliberately left out.

## The three biggest stories

1. **China fires water cannon at Philippine vessel** — Beijing says its
   coast guard used water cannon on a Philippine vessel near Pratas on
   Saturday, as Manila protested a nine-day survey in its waters.
2. **Canada lead Jamaica 1-0 in W final** — Canada led Jamaica 1-0 at
   half-time in the CONCACAF W Championship final in Houston, chasing a
   third title in Jamaica's first final.
3. **Georgia lead Texas in last SEC final** — Georgia led Texas 27-17 with
   five minutes left in the 35th and last SEC Championship Game, after a
   late Peyton Woodring field goal.

Two finals were still being played when this page was locked (00:35 UTC):
the SEC final was in its last five minutes and the CONCACAF W final was at
half-time, so both leads honestly report the score at lock time instead of
guessing a winner.

## What is on the page

- **Masthead** — Sunday 6 December 2026, in a deep navy for the even
  date, with the day in numbers: 12.5M Peru runoff voters, 879,234 UPPSC
  exam candidates, 227,642 North Cyprus voters, $43,195 for Bitcoin early
  Sunday, 17,657 ha of Tasmania fire area, and 6,750 Doha Forum delegates.
- **Top stories** — the Pratas water-cannon incident, the CONCACAF W
  final, and the last SEC Championship Game, each with its own
  illustrated panel.
- **Middle band** — the Doha Forum's second day, Peru's regional runoffs,
  North Cyprus's double polls, Niemann leading the Australian Open, the
  Bondi memorial concert, Bitcoin steadying after its crash, the last Big
  Ten title game, the Celtics visiting the hurt Pistons, the Abu Dhabi
  Grand Prix, the North London derby, the Trump–Wu snooker final, and
  Eisenkot's deadline to govern.
- **Map** — every lead and medium story pinned at its real place, with
  leader lines where pins would collide.
- **Date check** — the older stories left out on purpose, from Spain's
  29 November election to the Fort Hood execution on 5 December.
- **Also on** — 29 more stories, from the UTSA–North Texas final in San
  Antonio to France 24 turning 20, each with its country's flag.

## How it was made

The page is drawn by a Python script (`build_news_image_20261206.py`,
kept outside this repository) with the Pillow library: every word is
rendered by code, the three lead panels are generated illustrations
without text, and the middle-band scenes are drawn by code. The build is
deterministic — two runs write identical bytes. The entry program,
`main.ts`, only copies the finished `entry.png` to the output directory
after checking it is a whole 1024x1024 PNG under 1 MiB.

## Sources

Reuters, AP, BBC, CNN, Al Jazeera, Guardian and others, as credited on
each story. Every story here happened, or was first reported, on Sunday
6 December 2026; where a story was first reported on Sunday but the event
was earlier, the page says so ("Beijing says Saturday", "reported today").

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, the 1024x1024 front page.

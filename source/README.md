# Original materials

Every file the case pages embed as an original material lives in this folder. The "Original materials" block on each case page reads from it, and so does `source-preview.html`. The materials config in `gen_source.py` lists every page title and section link, so a renamed or moved file needs a matching edit there.

| Path | Used on | What it is | Original |
| --- | --- | --- | --- |
| `deadlock/s01.jpg` to `s31.jpg` | `work/deadlock-playstyles.html` | Fighting for Souls final presentation, 31 slides | Canva deck |
| `wikipedia-notebook.html` | `work/wikipedia-routes.html` | Report notebook | `main.html` in the wikipedia-clickstream-referral-routes repo; refreshed nightly by `sync_sources.py` |
| `coursera-notebook.html` | `work/coursera-recommender.html` | Report notebook | `main.html` in the coursera-next-course-recommender repo; refreshed nightly by `sync_sources.py` |
| `address-notebook.html` | `work/ph-address-intelligence.html` | Technical report, Resolving Free-Text Philippine Addresses to PSGC Codes | `main.html` in the ph-address-intelligence repo (synced nightly) |
| `pokelytics/s01.jpg` to `s27.jpg` | `work/pokemon-team-performance.html` | Pokélytics final presentation, 27 slides | Canva deck |
| `pokelytics-board.jpg`, `pokelytics-board-thumb.jpg` | `work/pokemon-team-performance.html` | Pokélytics display board and its thumbnail | Canva design |
| `reddit-notebook.html` | `work/reddit-bridges.html` | Technical report, `main.ipynb` in reddit-community-network | Notebook |
| `goodspot/s01.jpg` to `s61.jpg` | `work/location-intelligence.html` | MARK 3336 final presentation, 61 slides | Canva design "MARK 3336 FINAL PRESENTATION", exported as PDF and rendered at 1280 px |
| `goodspot/npd/p01.jpg` to `p14.jpg`, `goodspot/npd-thumb.jpg` | `work/location-intelligence.html` | New Product Development, a concept paper | Google Doc "Marketing Proposal/Presentation", New Product Development tab only (PDF pages 34 to 47) |
| `goodspot/brand/p01.jpg` to `p18.jpg`, `goodspot/brand-thumb.jpg` | `work/location-intelligence.html` | A Brand Assessment | Same Google Doc, Brand Assessment tab only (PDF pages 48 to 65) |

The figures on the case pages are not in this folder: they live in `figs/` and come from each project's repo through `sync_sources.py`. The résumé is `resume.pdf` at the site root, fetched by `fetch_resume.py`.

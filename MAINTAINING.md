# Maintaining RoboAtlas

This repository is the maintained RoboAtlas list. Contributors are Sai Dinesh Sarisa ([Dinesh25s](https://github.com/Dinesh25s)) and SARISA Robotics ([sarisarobotics](https://github.com/sarisarobotics)). SARISA Robotics stays in its own repository.

The README is generated. The data files are the source of truth.

## Weekly check

1. Run `npm run validate`.
2. Run `npm run check-links`.
3. Open `reports/link-check.json`.
4. For each broken GitHub URL, confirm the repository moved, archived, or disappeared.
5. Update the matching record in `data/`. Keep quiet or archived projects marked. Do not delete the history.
6. Run `npm run generate` and commit the data change with the README.

GitHub Actions runs the same validate and link check every Monday.

## Adding a record

A new stack, book, course, paper, or tool needs a public URL. Record only facts you can point at. Do not invent star counts, licenses, prices, or hardware results.

Landmark papers live in `data/papers.json` under `landmark`. Keep the daily `papers` feed separate. `npm run sync` copies wiki feeds, including landmark papers, and must not drop that list.

## Licenses

- Scripts and schemas: MIT
- Curated catalog: CC BY-SA 4.0

That split fits a maintained resource list. The scripts can be reused. The catalog can be shared if RoboAtlas is credited and adaptations stay under the same license.

## Support

Buy Me a Coffee is part of keeping this catalog free. The coffee link is added only after the maintainer username is confirmed, so the repository cannot point at the wrong account.

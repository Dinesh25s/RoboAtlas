# Contributing to RoboAtlas

RoboAtlas is a maintained robotics catalog, in the same spirit as public robotics resource lists, with structured records instead of a hand-edited link dump.

## What belongs here

- A stack, book, course, paper, or tool with a public URL
- A license, ROS release, or activity correction with a source
- A short technical summary

Do not add invented star counts, street prices, hardware trials, or copied book and paper text.

## How to change a record

1. Edit the matching file in `data/`.
2. Keep archived or quiet projects marked. Do not delete the history.
3. Run `npm run validate` and `npm run generate`.
4. Open a pull request that names the source URL for each changed fact.

`README.md` is generated. Do not edit it by hand.

## Licenses

- Scripts and schemas: MIT (`LICENSE`)
- Curated catalog: CC BY-SA 4.0 (`LICENSE-CONTENT`)

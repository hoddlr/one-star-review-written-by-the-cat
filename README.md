# One-Star Review, Written by the Cat

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node-22.x-brightgreen.svg)](https://nodejs.org/)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue.svg)](https://make.fun)

A one-star review of a work-from-home setup, written in the voice of the house cat who lives there — entered in the [make.fun](https://make.fun) bounty `u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91`.

> One star. He stole my keyboard spot for a video call, shushed me off the warm laptop. I live here too.

## Run

```sh
npx tsx main.ts
```

The program writes the review to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). It is deterministic — no network, no randomness, no clock — and writes the same bytes on every run. The text is 102 characters and 21 words, inside the sealed gate of 1–130 UTF-8 characters.

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT

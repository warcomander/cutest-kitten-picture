# cutest-kitten-picture

[![Bounty](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=badge&utm_campaign=bounty)
[![Rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/warcomander/cutest-kitten-picture/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=bounty)
[![Reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/warcomander/cutest-kitten-picture/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=bounty)

## The picture

A tiny ginger kitten wrapped snugly in a soft cream knitted blanket, with
only its round face and two little paws peeking out. Big amber eyes look
straight at the camera, head tilted just a little, in soft golden-hour
window light with a gentle rim light on the fuzz of its ears. Behind it, a
warm, blurred living room — nothing else competing for attention, and no
text anywhere. The idea is simple: the cutest thing in the frame is the
kitten, and the blanket makes it feel like a warm hug.

The image was AI-generated in this build session, from a prompt written for
this bounty. Three versions were made and the best one was picked: the one
with the roundest, most even amber eyes, pink toe beans showing on both
paws, and the clearest golden rim light.

## Run it

```sh
node main.ts
```

That copies `entry.png` (1024×1024, under 1 MiB) to the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`) as `entry.png`. The script
checks first that the file exists, is not empty, is under the size limit,
and starts with real JPEG or PNG magic bytes — and stops with an error if
any of that fails.

## Files

- `entry.png` — the entry image.
- `main.ts` — the courier script (Node 22, standard library only).
- `LICENSE` — MIT.

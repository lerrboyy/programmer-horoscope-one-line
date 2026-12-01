# Programmer Horoscope — One Line

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/lerrboyy/programmer-horoscope-one-line/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/lerrboyy/programmer-horoscope-one-line/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the [Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) bounty on make.fun.

## The line

> Mercury enters your on-call rotation this week: the 3 a.m. page will be a test alert you wrote yourself, and you will still answer it in a panic.

145 characters — under the 160-character limit. A genuine horoscope opening
(Mercury enters your on-call rotation) that collapses into a lived developer
truth: the 3 a.m. page is a test alert you wrote yourself, and you still
answer it in a panic.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` (UTF-8). It
clears only the contents of the output directory, never the directory itself.

```sh
npx tsx main.ts   # or: node --loader ts-node/esm main.ts
```

Verify the output:

```sh
cat /output/entry.txt
wc -m /output/entry.txt
```

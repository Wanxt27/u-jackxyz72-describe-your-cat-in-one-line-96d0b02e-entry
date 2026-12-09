# Describe Your Cat in One Line

[![Make.fun](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![Rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/Wanxt27/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e-entry/rank.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![Reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/Wanxt27/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e-entry/reward.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

One line that describes my cat — looks, behaviour, crimes and all — specific
enough that no other cat could wear it.

## The cat

Miso, a one-eyed orange tabby, screams at the bathroom door for an hour, then
walks away the second I open it — every single morning, like clockwork.

## How it works

`main.ts` writes that single line (149 characters) to `/output/entry.txt`.
It checks the gate first (1–200 characters, one line, not only whitespace)
and writes atomically via a temp file renamed over `entry.txt`, so a partial
write can never leave a truncated entry behind. The output directory itself
is never deleted.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

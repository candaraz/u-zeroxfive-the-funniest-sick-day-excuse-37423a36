# The Funniest Sick-Day Excuse

My entry for the make.fun bounty **The Funniest Sick-Day Excuse**: a small
Node 22 program whose whole job is to hand the grader one line — the excuse
stored in `entry.txt` — copied byte for byte into the output directory.

The excuse this round: you ring in sick, the doctor asks how long you have
felt this way, you answer honestly… and he pulls up a chair. One line, no
trailing newline, comfortably inside the competition's 200-character gate.

`main.ts` uses only the Node standard library, resolves every path from its
own directory, clears the contents of `MAKEFUN_OUTPUT_DIR` (never the
directory itself), and writes `entry.txt` as the single output file, so
every run produces identical bytes.

[![make.fun](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![rank](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/candaraz/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/rank.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/leaderboard)
[![reward](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/candaraz/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/reward.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)

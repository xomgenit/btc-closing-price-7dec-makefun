// Bitcoin Closing Price on 7 December — make.fun entry.
// Writes one exact price call plus one sentence of concrete reasoning
// to /output/entry.txt. The price is anchored to the live market at build
// time: BTC $47,868, +8.89% in 24h (CoinGecko, 2026-12-07 08:02 UTC),
// 24h high $48,387, 24h low $43,678, 24h volume $49.5B.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $48,214 after reclaiming the $48,000 level on $49.5 billion of 24-hour volume, while buyers defend the breakout into the daily close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

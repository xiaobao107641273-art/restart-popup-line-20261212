// Restart Required entry: popup confesses it timed the worst moment.
// Deterministic, no network; writes exactly that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Restart required: we waited until your 40 tabs, unsaved deck and 2 p.m. client call aligned, because an update nobody witnesses is just a rumor. [Restart in 10:00]";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Honest restart popup, one line, written to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";

const popup = [
  "Restart required: we waited until your 40 tabs, unsaved deck and",
  "2 p.m. client call aligned, because an update nobody witnesses",
  "is just a rumor. [Restart in 10:00]",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", popup, "utf8");
console.log(popup.length);

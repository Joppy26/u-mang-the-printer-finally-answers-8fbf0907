import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "12,847 sheets fed, zero thank-yous received. One folds sideways and suddenly I'm the one getting thumped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

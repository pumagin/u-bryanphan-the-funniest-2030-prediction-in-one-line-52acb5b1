import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "In 2030, at 7:03 a.m., my driverless car will circle the block while I sprint back inside for the phone that just texted me, 'Don't forget me.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
console.log(entry);

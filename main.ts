import { writeFileSync, mkdirSync } from "node:fs";

const line = "Mama hitung sampai tiga ya — satu... dua... DUA SETENGAH!";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

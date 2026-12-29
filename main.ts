import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputFile = readdirSync("/input")[0];
const text = readFileSync("/input/" + inputFile, "utf8");
const swapped = text.replace(/[a-z]/gi, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
writeFileSync("/output/" + inputFile.slice(0, -2) + "out", swapped);

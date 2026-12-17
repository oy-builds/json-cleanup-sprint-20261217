// Writes the judged artifact: a Node.js 22 program (source text) that
// cleans a JSON array of records. See README.md for the task summary.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record for each id, then sort by id.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const text = chunks.join("").trim();
  const records = text === "" ? [] : JSON.parse(text);
  // One pass: the first record seen for an id wins, later ones drop.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const cleaned = [...firstById.values()];
  // Compare ids directly, so negatives and the largest safe integers
  // order numerically with no subtraction rounding at the extremes.
  cleaned.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(cleaned));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");

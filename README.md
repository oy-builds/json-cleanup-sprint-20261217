[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/oy-builds/json-cleanup-sprint-20261217/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/oy-builds/json-cleanup-sprint-20261217/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint

Entry for the make.fun bounty "JSON Cleanup Sprint: One Program, Perfect
Output". `main.ts` writes `/output/entry.txt`: the source of a Node.js 22
program (standard library only) that reads a JSON array of objects from
stdin, keeps the first record for each `id`, sorts survivors by ascending
numeric `id`, and writes the resulting JSON array to stdout with every
field preserved.

Design notes:

- One pass with a `Map` keyed by `id`: first occurrence wins, later
  duplicates (even with different data) are dropped. O(n) indexing,
  O(n log n) sort, no quadratic scans.
- The comparator compares ids directly (`<` / `>`), so negative ids and
  large safe integers up to ±9007199254740991 order numerically with no
  subtraction rounding at the extremes.
- Records are passed through untouched, so nested fields, unicode and
  field order survive; output is exactly the JSON array, nothing else.
- Empty input array returns `[]`.

Run the generator with `node main.ts`; it writes `/output/entry.txt`.

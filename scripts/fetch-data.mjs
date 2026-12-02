// Re-fetch the local development snapshot from DefiLlama's public API.
// This is NOT part of the graded run: the grader supplies its own sealed
// snapshot at /input. Run from the repository root:
//
//   node scripts/fetch-data.mjs
//
// Writes data/protocols-raw.json (all protocols DefiLlama tracks) and
// data/meta.json (source + snapshot date). data/ is gitignored.
import { writeFileSync } from "node:fs";

const URL = "https://api.llama.fi/protocols";
const res = await fetch(URL, { headers: { accept: "application/json" } });
if (!res.ok) throw new Error(`DefiLlama API failed: ${res.status}`);
const data = await res.json();
if (!Array.isArray(data)) throw new Error("Unexpected DefiLlama response shape");
writeFileSync("data/protocols-raw.json", JSON.stringify(data));
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "data/meta.json",
  JSON.stringify(
    {
      fetchedAt: new Date().toISOString(),
      snapshotDate: today,
      source: "DefiLlama public API",
      url: URL,
      protocols: data.length,
      note: "Local development snapshot only. The grader runs main.ts on its own sealed snapshot at /input; this file is gitignored and is NOT part of the submitted entry.",
    },
    null,
    2,
  ) + "\n",
);
console.log(`Fetched ${data.length} protocols, snapshot date ${today}`);

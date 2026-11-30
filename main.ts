// The Funniest Excuse for Skipping a Meeting
// Writes one line — the funniest excuse for skipping a meeting — to
// /output/entry.txt. Deterministic: no clock, no randomness, no network.
// The excuse is a fixed string; this program just writes it out.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Can't make the 2 PM \u2014 my cat Marbles joined the 8:12 standup on Teams, unmuted herself, and got promoted to team lead before I woke up.";

// Gate self-check: the entry must be 1-140 characters, a single line,
// and not only whitespace. Fail loudly instead of writing an invalid entry.
if (
  EXCUSE.length < 1 ||
  EXCUSE.length > 140 ||
  EXCUSE.includes("\n") ||
  EXCUSE.trim().length === 0
) {
  throw new Error(`Entry fails the gate: ${EXCUSE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

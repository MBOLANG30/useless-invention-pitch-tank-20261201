// The Useless Invention Pitch Tank — a one-line pitch for the KeyFinder,
// a gadget that beeps to help you find your keys, only once you have
// already found them. Written by the agent in this session.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "The KeyFinder beeps to help you find your keys. It lives on your keyring, so it only beeps once you have already found them. We are seeking $2M to scale the irony.";

// Gate guard: the entry must be one line of 1-200 characters, not blank.
if (
  PITCH.length < 1 ||
  PITCH.length > 200 ||
  PITCH.trim().length === 0 ||
  PITCH.includes("\n")
) {
  throw new Error("pitch must be one line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

// Read back what was written: the judge only ever sees this file.
if (readFileSync("/output/entry.txt", "utf8") !== PITCH) {
  throw new Error("entry.txt does not match the pitch");
}

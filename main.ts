// The Word You'd Delete From the Dictionary
// make.fun bounty: u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2
//
// The entry is a single word written to /output/entry.txt, with nothing
// else attached: no trailing newline, no caption, no explanation.
//
// The word: "mnemonic"
// A memory aid spelled with a silent M nobody can remember. The one word
// whose own spelling betrays its meaning: it exists to help you remember,
// and the first letter is the part everyone forgets. Delete it, and the
// dictionary loses the only word that fails its own job description.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "mnemonic";

// Gate self-check, mirroring the sealed scorer: UTF-8 text, 1 to 77
// characters, not only whitespace, exactly one word, nothing added.
// Fail loudly instead of writing an entry the gate would refuse.
if (!/^[^\s]{1,77}$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// The Funniest Thing Your Phone Would Say
//
// Round 2 judged the second version of this entry 622nd of 2,359.
// That line kept a secret and said nothing, and the blind judge
// treated the silence as what it was: a passive phone. The leaders
// of round 1 all act - one vibrates on purpose, one drains itself
// to watch its owner panic, one threatens to send an unsent text.
//
// This version returns to the scene that ranked third in round 1,
// a phone fished out of a toilet and then used to Google whether
// it is waterproof, and repairs the weakness that kept that line
// behind the toilet-revenge leader. The first version ended with
// a comment about asking the victim. This one ends with an act:
// the victim searches back, and the search it chooses is the one
// the toilet earned.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You dropped me in the toilet, fished me out, Googled 'is it waterproof?' On me. I searched 'how to drown an owner.'";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. The task adds: a single line in the phone's own
// voice. The trailing newline counts against the 200.
function checkGate(line: string): string[] {
  const problems: string[] = [];
  const written = line + "\n";
  if ([...written].length < 1 || [...written].length > 200) {
    problems.push(
      `written entry must be 1-200 characters, got ${[...written].length}`,
    );
  }
  if (line.trim().length === 0) {
    problems.push("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    problems.push("entry line must not have leading or trailing white space");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("entry line must be a single line");
  }
  // The judge's first criterion needs the phone itself to speak, so
  // require a first-person marker rather than trusting the constant.
  if (!/\b(me|I|my)\b/.test(line)) {
    problems.push("entry line must speak in the phone's first person");
  }
  // The line is read aloud and repeated, so stray double spaces or a
  // missing final stop would blunt the beats. The first run of this
  // version proved the stop check needs to allow a closing quote:
  // the punch is a quoted search, so the line ends owner.' with the
  // quote after the stop.
  if (/ {2}/.test(line)) {
    problems.push("entry line must not contain double spaces");
  }
  if (!/\.'?$/.test(line)) {
    problems.push("entry line must end with a full stop");
  }
  // The joke is a mirror: the owner searches on the phone, then the
  // phone searches back. Guard both halves so a future edit cannot
  // quietly drop the retaliation and return to a passive victim.
  if (!line.includes("Googled 'is it waterproof?'")) {
    problems.push("entry line must keep the owner's search on the victim");
  }
  if (!line.includes("I searched 'how to drown an owner.'")) {
    problems.push("entry line must keep the phone's search back");
  }
  if (line.indexOf("I searched") < line.indexOf("Googled")) {
    problems.push("the phone's search must answer the owner's, not precede it");
  }
  return problems;
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  throw new Error(problems.join("; "));
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

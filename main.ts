// The Funniest Thing Your Phone Would Say
//
// The phone speaks in first person about a concrete accident: it was
// dropped in the toilet, fished out, and then used to Google whether it
// is waterproof. The joke has one idea - the owner consults the victim
// about its own survival - and the punch lands on the last word.
//
// The live field at build time held ex-draft, password, plugged-at-1%,
// and ceiling-photo lines, so this entry avoids battery blame, drafts,
// scroll tabs, and screen-time reports entirely.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision note: the first draft ended "Thanks for consulting the
// victim." That read politely sarcastic, but the thanks softened the
// phone's attitude and the setup ran straight into "on me" with no
// beat. This version puts a dash pause before "on me" so the absurdity
// lands, then closes with the shorter verdict "Bold, asking the
// victim." - the punch word still ends the line, and the phone sounds
// like it has feelings about being consulted, not gratitude for it.
const LINE =
  "You dropped me in the toilet, fished me out, and Googled 'is it waterproof?' — on me. Bold, asking the victim.";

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
  return problems;
}

const problems = checkGate(LINE);
if (problems.length > 0) {
  throw new Error(problems.join("; "));
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

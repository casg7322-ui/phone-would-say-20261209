// The Funniest Thing Your Phone Would Say
//
// The phone speaks in first person about a secret only it knows: the
// owner still unlocks it with an ex's birthday, and the girlfriend
// types that same birthday every day. The joke has one idea - the
// phone keeps the secret - and the turn reframes its silence as
// loyalty, which lands on the last word.
//
// Round 1 ranked the first version of this entry third of 1,928,
// behind a toilet-revenge line and a photos-of-mother line. This
// version leaves both contested mechanisms behind: no toilet, no
// photo counting, no battery revenge. Unlocking is a daily, intimate
// phone ritual, so the phone's voice is built into the setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision note: an earlier draft of this line ended "I'm the loyal
// one." That was close, but "here" matters - the phone is present in
// the owner's hand every day, watching the girlfriend type the ex's
// birthday, and saying nothing. The four short beats (you unlock me,
// she does too, I say nothing, I'm the loyal one here) keep one
// clear joke with no explanation after the punch.
const LINE =
  "You unlock me with your ex's birthday. Your girlfriend does it every day too. I say nothing. I'm the loyal one here.";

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
  // missing final stop would blunt the four-beat rhythm.
  if (/ {2}/.test(line)) {
    problems.push("entry line must not contain double spaces");
  }
  if (!line.endsWith(".")) {
    problems.push("entry line must end with a full stop");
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

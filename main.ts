import { mkdirSync, writeFileSync } from "node:fs";

// Candidate pool: nine ultra-polite microwave signs, all obeying one rule + a threat.
// M2 ("90-second memory and a two-year grudge") was the brevity favourite.
// M3 ("Tuesday's yogurt... attending team meetings") had the best raw number.
// M4/M5/M6/M7/M8 covered tenant fish, advance tolerance, "for tomorrow" notes,
// the 0:04 walk-away, and the 60-second vinegar cycle.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice:
// M3 beats M1 on numbers, but M1 beats M3 on office scene, voice and sign punch.
// M2 beats M1 on compactness, but loses on shared-kitchen texture and the fish.
// M1 beats M6/M7/M8 on memorability because "adopt your fish" is loving menace.
// Beats: polite rule (remove lunch when the beep stops) -> office hostage image
// -> end reversal where nobody agreed to adopt the fish.
// Winner M1 beat runners-up because a taped sign needs one recognisable sin
// and one absurd consequence, not a list of microwave grievances.
// Revision pass: "take your fish" -> "adopt your fish" after the first 141/160 run;
// "adopt" carries the loving menace that decided the pairwise win over M3.
// Cap check: 142/160 code points, guard throws if the line ever exceeds CAP = 160.
// Output contract: create /output, write text + newline to /output/entry.txt,
// then log "n/CAP" followed by the single-line text.
const CAP = 160;
const text = "Kindly remove your lunch when the beep stops. I am a microwave, not a hostage negotiator, and nobody in this office agreed to adopt your fish.";
const n = [...text].length;
if (n > CAP) throw new Error(`Entry is ${n}/${CAP} characters, over cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);

import { EyeExpression } from "../data/narrationTimeline";

export type IndonesianViseme =
  | "mouth_smile"
  | "mouth_a"
  | "mouth_i"
  | "mouth_u"
  | "mouth_e"
  | "mouth_o"
  | "mouth_mbp";

export function wordToIndonesianVisemes(word: string): IndonesianViseme[] {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!clean) return ["mouth_smile"];

  const normalized = clean
    .replace("1848", "seribudelapanratusempatpuluhdelapan")
    .replace("336", "tigaratus tiga puluh enam")
    .replace("50", "limapuluh");

  const visemes: IndonesianViseme[] = [];
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (ch === "m" || ch === "b" || ch === "p") {
      if (visemes[visemes.length - 1] !== "mouth_mbp") visemes.push("mouth_mbp");
    } else if (ch === "a") visemes.push("mouth_a");
    else if (ch === "i" || ch === "y") visemes.push("mouth_i");
    else if (ch === "u" || ch === "w") visemes.push("mouth_u");
    else if (ch === "e") visemes.push("mouth_e");
    else if (ch === "o") visemes.push("mouth_o");
  }
  return visemes.length > 0 ? visemes : ["mouth_a"];
}

export function getDeterministicEyeLayer(
  frame: number,
  baseExpression: EyeExpression
): EyeExpression {
  if (baseExpression === "eyes_closed" || baseExpression === "eyes_wink") {
    return baseExpression;
  }
  const cycleIndex = Math.floor(frame / 118);
  const pseudoOffset = ((cycleIndex * 37 + 19) % 46) + 92;
  const localFrame = frame % pseudoOffset;
  if (localFrame === 0 || localFrame === 4) return "eyes_half";
  if (localFrame >= 1 && localFrame <= 3) return "eyes_closed";
  return baseExpression;
}

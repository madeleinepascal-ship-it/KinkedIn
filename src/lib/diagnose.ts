import { ARCHETYPES, Archetype } from "./archetypes";

export interface DiagnosisResult {
  primary: Archetype;
  secondary: Archetype | null;
  scores: { archetype: Archetype; percent: number }[];
  intensity: number; // 0-100, overall "corporate kink energy"
  signals: string[]; // matched phrases, for flavor
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function diagnose(posts: string[]): DiagnosisResult {
  const text = posts.join("\n").toLowerCase();
  const nonEmptyPosts = posts.filter((p) => p.trim().length > 0);

  const scored = ARCHETYPES.filter((a) => a.keywords.length > 0).map((archetype) => {
    let score = 0;
    const matched: string[] = [];
    for (const keyword of archetype.keywords) {
      const re = new RegExp(escapeRegExp(keyword.toLowerCase()), "g");
      const count = (text.match(re) || []).length;
      if (count > 0) {
        score += count;
        matched.push(keyword);
      }
    }
    return { archetype, score, matched };
  });

  const totalScore = scored.reduce((sum, s) => sum + s.score, 0);

  // Flavor heuristics that add a little noise/spice on top of keyword scoring.
  const exclamations = (text.match(/!/g) || []).length;
  const emojis = (text.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu) || []).length;
  const capsWords = (text.match(/\b[A-Z]{3,}\b/g) || []).length;

  const vanilla = ARCHETYPES.find((a) => a.id === "vanilla-networker")!;

  if (totalScore === 0 || nonEmptyPosts.length === 0) {
    return {
      primary: vanilla,
      secondary: null,
      scores: ARCHETYPES.map((a) => ({ archetype: a, percent: a.id === "vanilla-networker" ? 100 : 0 })),
      intensity: 8,
      signals: [],
    };
  }

  const sorted = [...scored].sort((a, b) => b.score - a.score);
  const primaryEntry = sorted[0];
  const secondaryEntry = sorted[1] && sorted[1].score > 0 ? sorted[1] : null;

  const maxScore = sorted[0].score || 1;
  const percentScores = ARCHETYPES.map((a) => {
    const entry = scored.find((s) => s.archetype.id === a.id);
    if (!entry) return { archetype: a, percent: 0 };
    return { archetype: a, percent: Math.round((entry.score / maxScore) * 100) };
  }).sort((a, b) => b.percent - a.percent);

  const intensityRaw =
    totalScore * 6 + exclamations * 2 + emojis * 3 + capsWords * 4 + nonEmptyPosts.length * 2;
  const intensity = Math.max(5, Math.min(100, Math.round(intensityRaw)));

  return {
    primary: primaryEntry.archetype,
    secondary: secondaryEntry ? secondaryEntry.archetype : null,
    scores: percentScores,
    intensity,
    signals: primaryEntry.matched,
  };
}

// Pengganti lokal @remotion/captions: createTikTokStyleCaptions (perilaku sama: token digabung dalam jendela ms).
export type Caption = {text: string; startMs: number; endMs: number; timestampMs: number | null; confidence: number | null};
export const createTikTokStyleCaptions = ({captions, combineTokensWithinMilliseconds}: {captions: Caption[]; combineTokensWithinMilliseconds: number}) => {
  const pages: {text: string; startMs: number; durationMs: number; tokens: {text: string; fromMs: number; toMs: number}[]}[] = [];
  let cur: (typeof pages)[number] | null = null;
  for (const c of captions) {
    const startsWord = c.text.startsWith(' ') || !cur;
    if (cur && startsWord && c.startMs - cur.startMs >= combineTokensWithinMilliseconds) {
      pages.push(cur);
      cur = null;
    }
    if (!cur) cur = {text: '', startMs: c.startMs, durationMs: 0, tokens: []};
    cur.text += c.text;
    cur.tokens.push({text: c.text, fromMs: c.startMs, toMs: c.endMs});
    cur.durationMs = c.endMs - cur.startMs;
  }
  if (cur) pages.push(cur);
  // pada Remotion asli, token pertama tiap halaman tanpa spasi awal; tidak memengaruhi tampilan kita
  return {pages};
};

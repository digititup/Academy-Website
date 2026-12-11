// Unicode Devanagari -> Preeti keystrokes, for the Aakriti display font
// (Aakriti only ships the legacy Preeti layout, no Unicode Devanagari).
// Ported from the thumbnail-hero skill's preeti.py.
// Known Aakriti gaps: no ट्ट/ड्ड ligature; word-final half forms are written as full form + "\".

const HALANT = "्";
const RA = "र";

const FULL: Record<string, string> = {
  क: "s", ख: "v", ग: "u", घ: "3", ङ: "ª", च: "r", छ: "5", ज: "h", झ: "em", ञ: "`", ट: "6", ठ: "7",
  ड: "8", ढ: "9", ण: "0f", त: "t", थ: "y", द: "b", ध: "w", न: "g", प: "k", फ: "km", ब: "a", भ: "e",
  म: "d", य: "o", र: "/", ल: "n", व: "j", श: "z", ष: "if", स: ";", ह: "x",
};
const HALF: Record<string, string> = {
  फ: "Km", क: "S", ख: "V", ग: "U", च: "R", ज: "H", ण: "0", त: "T", थ: "Y", ध: "W", न: "G", प: "K", ब: "A",
  भ: "E", म: "D", ल: "N", व: "J", श: "Z", ष: "i", स: ":",
};
const CONJ: Record<string, string> = {
  "क्ष": "If", "त्र": "q", "ज्ञ": "1", "त्त": "Q", "द्ध": "4", "द्द": "2", "द्य": "B", "द्व": "å", "क्त": "Qm", "श्र": ">",
};
const CONJ_HALF: Record<string, string> = { "क्ष": "I" };
const VOWEL: Record<string, string> = {
  अ: "c", आ: "cf", इ: "O", ई: "O{", उ: "p", ऊ: "pm", ऋ: "C", ए: "P", ऐ: "P]", ओ: "cf]", औ: "cf}",
};
const MATRA: Record<string, string> = {
  "ा": "f", "ि": "l", "ी": "L", "ु": "'", "ू": '"', "ृ": "[", "े": "]", "ै": "}", "ो": "f]", "ौ": "f}",
};
const MOD: Record<string, string> = { "ं": "+", "ँ": "F", "ः": "M" };
const DIG: Record<string, string> = Object.fromEntries([..."०१२३४५६७८९"].map((d, i) => [d, ")!@#$%^&*("[i]]));
const PUNCT: Record<string, string> = { "।": ".", "-": "–", "—": "–", "?": "<" };

const isDeva = (c: string | undefined) => !!c && c >= "ऀ" && c <= "ॿ";

export function toPreeti(text: string): string {
  const t = [...text];
  const n = t.length;
  const out: string[] = [];
  let i = 0;
  while (i < n) {
    const ch = t[i];
    if (ch in FULL) {
      let cl = [ch];
      let j = i + 1;
      while (j + 1 < n && t[j] === HALANT && t[j + 1] in FULL) {
        cl.push(t[j + 1]);
        j += 2;
      }
      const trailingHalant = j < n && t[j] === HALANT;
      if (trailingHalant) j++;
      const matras: string[] = [];
      const mods: string[] = [];
      while (j < n && t[j] in MATRA) matras.push(t[j++]);
      while (j < n && t[j] in MOD) mods.push(t[j++]);
      const reph = cl.length > 1 && cl[0] === RA;
      if (reph) cl = cl.slice(1);
      const rakar = cl.length > 1 && cl[cl.length - 1] === RA;
      if (rakar) cl = cl.slice(0, -1);
      const wordEnd = j >= n || !isDeva(t[j]);
      const body: string[] = [];
      let k = 0;
      while (k < cl.length) {
        const last = k === cl.length - 1;
        const pair = k + 1 < cl.length ? cl[k] + HALANT + cl[k + 1] : null;
        if (pair && pair in CONJ) {
          const isLastPair = k + 1 === cl.length - 1;
          body.push(isLastPair && !trailingHalant ? CONJ[pair] : CONJ_HALF[pair] ?? CONJ[pair] + "\\");
          k += 2;
          continue;
        }
        if ((cl[k] === "ट" || cl[k] === "ड") && cl[k + 1] === cl[k]) {
          body.push(FULL[cl[k]] + "\\");
          k++;
          continue;
        }
        if (last && !trailingHalant) body.push(FULL[cl[k]]);
        else body.push(!(last && wordEnd) && HALF[cl[k]] ? HALF[cl[k]] : FULL[cl[k]] + "\\");
        k++;
      }
      let s = body.join("");
      if (rakar) s += ["ट", "ठ", "ड", "ढ"].includes(cl[cl.length - 1]) ? "«" : "|";
      const pre = matras.includes("ि") ? "l" : "";
      let post = matras.filter((m) => m !== "ि").map((m) => MATRA[m]).join("");
      if (reph) post = post.startsWith("f") || post.startsWith("L") ? post[0] + "{" + post.slice(1) : "{" + post;
      out.push(pre + s + post + mods.map((m) => MOD[m]).join(""));
      i = j;
      continue;
    }
    if (ch in VOWEL) {
      let j = i + 1;
      let v = VOWEL[ch];
      while (j < n && t[j] in MOD) v += MOD[t[j++]];
      out.push(v);
      i = j;
      continue;
    }
    out.push(DIG[ch] ?? PUNCT[ch] ?? MATRA[ch] ?? MOD[ch] ?? ch);
    i++;
  }
  return out.join("").replaceAll("/'", "?").replaceAll('/"', "¿");
}

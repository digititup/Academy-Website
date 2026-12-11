import { saveProduct } from "@/app/actions/admin";
import { parseList } from "@/lib/format";
import { accents } from "@/lib/products";
import type { Product } from "@prisma/client";

function toLocalInput(d: Date | null | undefined) {
  if (!d) return "";
  const np = new Date(new Date(d).getTime() + (5 * 60 + 45) * 60000);
  return np.toISOString().slice(0, 16);
}

const F = ({ label, hint, children, wide }: { label: string; hint?: string; children: React.ReactNode; wide?: boolean }) => (
  <div className={wide ? "sm:col-span-2" : ""}>
    <label className="label">{label}</label>
    {children}
    {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
  </div>
);

export function ProductForm({ p, defaultType = "COURSE" }: { p?: Product | null; defaultType?: string }) {
  const type = p?.type ?? defaultType;
  const faqText = parseList<{ q: string; a: string }>(p?.faqs).map((f) => `${f.q}\n${f.a}`).join("\n\n");
  return (
    <form action={saveProduct.bind(null, p?.id ?? null)} className="space-y-6">
      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <h2 className="text-lg font-bold sm:col-span-2">Basics</h2>
        <F label="Type">
          <select name="type" defaultValue={type} className="input">
            <option value="COURSE">Recorded course (AI Masterclass)</option>
            <option value="COHORT">Weekly cohort (live)</option>
            <option value="SKILL">Skill (स्किल पसल)</option>
          </select>
        </F>
        <F label="Status">
          <select name="status" defaultValue={p?.status ?? "DRAFT"} className="input">
            <option value="PUBLISHED">Published</option>
            <option value="COMING_SOON">Coming soon</option>
            <option value="DRAFT">Draft (hidden)</option>
          </select>
        </F>
        <F label="Title (English)"><input name="title" defaultValue={p?.title} required className="input" /></F>
        <F label="Title (नेपाली)" hint="Shown in the Aakriti font."><input name="titleNp" defaultValue={p?.titleNp ?? ""} className="input np" /></F>
        <F label="URL slug" hint="e.g. ai-masterclass"><input name="slug" defaultValue={p?.slug} required className="input font-mono" /></F>
        <F label="Category">
          <select name="category" defaultValue={p?.category ?? "AI"} className="input">
            {["AI", "CONTENT", "VIDEO", "DESIGN", "BUSINESS"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </F>
        <F label="Tagline" wide><input name="tagline" defaultValue={p?.tagline} className="input np" /></F>
        <F label="Description" hint="Blank line = new paragraph." wide><textarea name="description" defaultValue={p?.description} rows={6} className="input np" /></F>
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-3">
        <h2 className="text-lg font-bold sm:col-span-3">Pricing & display</h2>
        <F label="Price (NPR)" hint="0 = free"><input name="price" type="number" min={0} defaultValue={p?.price ?? 0} className="input" /></F>
        <F label="Compare-at price (NPR)" hint="Shows as crossed out"><input name="comparePrice" type="number" min={0} defaultValue={p?.comparePrice ?? ""} className="input" /></F>
        <F label="Sort order"><input name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 0} className="input" /></F>
        <F label="Card colour">
          <select name="accent" defaultValue={p?.accent ?? "green"} className="input">{Object.keys(accents).map((a) => <option key={a}>{a}</option>)}</select>
        </F>
        <F label="Thumbnail URL" hint="Optional. Leave empty for auto artwork."><input name="thumbnail" defaultValue={p?.thumbnail ?? ""} className="input" /></F>
        <F label="Preview video" hint="YouTube link or ID"><input name="previewVideo" defaultValue={p?.previewVideo ?? ""} className="input" /></F>
        <F label="Level"><input name="level" defaultValue={p?.level ?? "Beginner"} className="input" /></F>
        <F label="Duration text"><input name="duration" defaultValue={p?.duration ?? ""} className="input" /></F>
        <F label="Language"><input name="language" defaultValue={p?.language ?? "नेपाली + English"} className="input np" /></F>
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="featured" defaultChecked={p?.featured} className="size-4 accent-brand" /> Featured on home page</label>
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <h2 className="text-lg font-bold sm:col-span-2">Selling points</h2>
        <F label="Highlights (one per line)"><textarea name="highlights" rows={6} defaultValue={parseList(p?.highlights).join("\n")} className="input np" /></F>
        <F label="What you'll learn (one per line)"><textarea name="outcomes" rows={6} defaultValue={parseList(p?.outcomes).join("\n")} className="input np" /></F>
        <F label="FAQs" hint="Question on first line, answer on next line(s). Blank line between FAQs." wide><textarea name="faqs" rows={6} defaultValue={faqText} className="input np" /></F>
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <h2 className="text-lg font-bold sm:col-span-2">Weekly cohort settings <span className="text-sm font-normal text-muted">(cohorts only)</span></h2>
        <F label="Next class date & time (Nepal time)"><input name="startDate" type="datetime-local" defaultValue={toLocalInput(p?.startDate)} className="input" /></F>
        <F label="Schedule text"><input name="schedule" defaultValue={p?.schedule ?? "हरेक शनिबार · 7:00–9:00 PM"} className="input np" /></F>
        <F label="Seats"><input name="seats" type="number" min={0} defaultValue={p?.seats ?? ""} className="input" /></F>
        <F label="Live class link" hint="Zoom / Meet — only enrolled students see it."><input name="liveLink" defaultValue={p?.liveLink ?? ""} className="input" /></F>
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <h2 className="text-lg font-bold sm:col-span-2">Skill settings <span className="text-sm font-normal text-muted">(skills only)</span></h2>
        <F label="Platforms" hint="Comma separated: Claude Code, Codex, Gemini, ChatGPT"><input name="platforms" defaultValue={parseList(p?.platforms).join(", ")} className="input" /></F>
        <F label="Download URL" hint="Google Drive / Dropbox link — only buyers see it."><input name="downloadUrl" defaultValue={p?.downloadUrl ?? ""} className="input" /></F>
        <F label="Install guide (buyers only)" wide><textarea name="installGuide" rows={4} defaultValue={p?.installGuide ?? ""} className="input np" /></F>
      </section>

      <div className="sticky bottom-4 flex justify-end">
        <button className="btn btn-primary btn-lg shadow-2xl">{p ? "Save changes" : "Create product"}</button>
      </div>
    </form>
  );
}

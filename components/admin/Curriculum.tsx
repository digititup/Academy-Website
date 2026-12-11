import { addModule, renameModule, deleteModule, saveLesson, deleteLesson } from "@/app/actions/admin";
import type { Module, Lesson } from "@prisma/client";

export function Curriculum({ productId, modules }: { productId: string; modules: (Module & { lessons: Lesson[] })[] }) {
  const total = modules.reduce((a, m) => a + m.lessons.length, 0);
  return (
    <section className="card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Curriculum <span className="font-normal text-muted">· {modules.length} modules · {total} videos</span></h2>
      </div>
      <p className="mt-1 text-sm text-muted">Video URL: paste an <b>unlisted</b> YouTube link, or a Bunny/Vimeo/MP4 link. Tick “Free preview” to let anyone watch.</p>
      <div className="mt-5 space-y-4">
        {modules.map((m) => (
          <details key={m.id} className="rounded-2xl border border-line">
            <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 font-semibold">
              <span className="np">{m.title}</span><span className="text-xs text-muted">{m.lessons.length} lessons</span>
            </summary>
            <div className="space-y-3 border-t border-line p-4">
              <form action={renameModule.bind(null, m.id)} className="flex gap-2">
                <input name="title" defaultValue={m.title} className="input np py-2" />
                <input name="sortOrder" type="number" defaultValue={m.sortOrder} className="input w-20 py-2" title="Order" />
                <button className="btn btn-ghost">Save</button>
              </form>
              {m.lessons.map((l) => (
                <form key={l.id} action={saveLesson.bind(null, m.id, l.id)} className="grid gap-2 rounded-xl bg-cream/60 p-3 sm:grid-cols-[1fr_1fr_70px_60px]">
                  <input name="title" defaultValue={l.title} className="input np py-2" placeholder="Lesson title" />
                  <input name="videoUrl" defaultValue={l.videoUrl ?? ""} className="input py-2" placeholder="Video URL" />
                  <input name="durationMin" type="number" defaultValue={l.durationMin} className="input py-2" title="Minutes" />
                  <input name="sortOrder" type="number" defaultValue={l.sortOrder} className="input py-2" title="Order" />
                  <textarea name="notes" defaultValue={l.notes} className="input np py-2 sm:col-span-3" rows={1} placeholder="Notes / resources (optional)" />
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1 text-xs font-semibold"><input type="checkbox" name="isPreview" defaultChecked={l.isPreview} className="accent-brand" /> Preview</label>
                  </div>
                  <div className="flex gap-2 sm:col-span-4">
                    <button className="btn btn-dark px-3 py-1.5 text-xs">Save lesson</button>
                    <button formAction={deleteLesson.bind(null, l.id)} className="btn btn-ghost px-3 py-1.5 text-xs text-coral">Delete</button>
                  </div>
                </form>
              ))}
              <form action={saveLesson.bind(null, m.id, null)} className="grid gap-2 rounded-xl border-2 border-dashed border-line p-3 sm:grid-cols-[1fr_1fr_80px_auto]">
                <input name="title" className="input np py-2" placeholder="New lesson title" required />
                <input name="videoUrl" className="input py-2" placeholder="Video URL" />
                <input name="durationMin" type="number" className="input py-2" placeholder="Min" />
                <button className="btn btn-primary">+ Add lesson</button>
              </form>
              <form action={deleteModule.bind(null, m.id)}><button className="text-xs font-semibold text-coral">Delete module and its lessons</button></form>
            </div>
          </details>
        ))}
      </div>
      <form action={addModule.bind(null, productId)} className="mt-4 flex gap-2">
        <input name="title" className="input np" placeholder="New module title, e.g. Module 7 · Bonus" required />
        <button className="btn btn-dark">+ Add module</button>
      </form>
    </section>
  );
}

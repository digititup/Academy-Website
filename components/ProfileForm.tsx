"use client";
import { useActionState } from "react";
import { updateProfile, type ProfileState } from "@/app/actions/student";

export function ProfileForm({ name, phone, email }: { name: string; phone: string; email: string }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfile, undefined);
  return (
    <form action={action} className="card mt-6 space-y-4 p-6">
      <div><label className="label">Email</label><input className="input bg-cream" value={email} disabled /></div>
      <div><label className="label" htmlFor="name">Full name</label><input className="input" id="name" name="name" defaultValue={name} required /></div>
      <div><label className="label" htmlFor="phone">Mobile (WhatsApp)</label><input className="input" id="phone" name="phone" defaultValue={phone} /></div>
      <div className="border-t border-line pt-4">
        <p className="mb-3 text-sm font-bold">Change password</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input" name="current" type="password" placeholder="Current password" autoComplete="current-password" />
          <input className="input" name="password" type="password" placeholder="New password (8+)" autoComplete="new-password" />
        </div>
      </div>
      {state?.error && <p className="np text-sm font-medium text-[#c2381f]">{state.error}</p>}
      {state?.ok && <p className="text-sm font-medium text-brand">{state.ok}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : "Save changes"}</button>
    </form>
  );
}

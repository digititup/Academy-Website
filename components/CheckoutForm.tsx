"use client";
import { useActionState } from "react";
import { createOrder, type OrderState } from "@/app/actions/orders";

export function CheckoutForm({ productId, free }: { productId: string; free: boolean }) {
  const [state, action, pending] = useActionState<OrderState, FormData>(createOrder, undefined);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="productId" value={productId} />
      {!free && (
        <>
          <div>
            <label className="label" htmlFor="reference">Transaction ID / Reference number *</label>
            <input className="input" id="reference" name="reference" required minLength={4} placeholder="e.g. 2026120912345" />
          </div>
          <div>
            <label className="label" htmlFor="note">Note (optional)</label>
            <textarea className="input min-h-20" id="note" name="note" placeholder="कुन app बाट pay गर्नुभयो, payer को नाम..." />
          </div>
        </>
      )}
      {state?.error && <p className="np rounded-xl bg-coral/10 px-4 py-3 text-sm font-medium text-[#c2381f]" role="alert">{state.error}</p>}
      <button className="btn btn-primary btn-lg w-full" disabled={pending}>
        {pending ? "Submitting…" : free ? "Get free access" : "I have paid — submit for verification"}
      </button>
    </form>
  );
}

import { waLink } from "@/lib/site";
import { WhatsApp } from "./Icons";

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hi Pratik, I'm on the Academy website and have a question.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/20 transition hover:scale-105"
    >
      <WhatsApp className="size-7" />
    </a>
  );
}

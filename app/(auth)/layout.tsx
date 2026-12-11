import Link from "next/link";
import Image from "next/image";
import { Np } from "@/components/Np";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-900 text-white lg:block">
        <Image src="/img/pratik-tech.png" alt="" fill className="object-cover opacity-50" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/"><Image src="/img/academy-logo-white.png" alt="Pratik Chaudhary Academy" width={300} height={110} className="h-10 w-auto" /></Link>
          <div>
            <p className="text-5xl font-bold leading-tight"><Np>सिक्ने यात्रा यहीँबाट सुरु।</Np></p>
            <p className="np mt-4 max-w-md text-white/75">
              एउटै account बाट तपाईंका सबै courses, live cohorts र skills — कहिलेसुकै, जहाँसुकैबाट।
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-paper">
        <div className="p-6 lg:hidden"><Link href="/"><Image src="/img/academy-logo.png" alt="Pratik Chaudhary Academy" width={300} height={110} className="h-9 w-auto" /></Link></div>
        <div className="flex flex-1 items-center justify-center p-6">{children}</div>
      </div>
    </div>
  );
}

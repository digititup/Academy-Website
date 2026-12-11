import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-paper p-6 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold text-brand">404</p>
        <h1 className="np mt-4 text-2xl font-bold">यो पेज भेटिएन</h1>
        <p className="mt-2 text-muted">The page you're looking for doesn't exist.</p>
        <Link href="/" className="btn btn-primary btn-lg mt-8">Go home</Link>
      </div>
    </div>
  );
}

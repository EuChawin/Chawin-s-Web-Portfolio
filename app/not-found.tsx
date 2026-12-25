import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full text-center">
        <p className="font-mono text-caption uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>
          404 · Not Found
        </p>
        <h1
          className="font-serif text-display leading-none mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          Page not found.
        </h1>
        <p
          className="text-body-lg mb-8 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          The page you are looking for may have moved, been archived, or does not exist.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft size={15} />
            Back to Portfolio
          </Link>
          <Link href="/studio" className="btn-ghost">
            Visit Studio Chawin
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

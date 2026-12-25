"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app:error]", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-md w-full text-center">
        <p className="section-label mb-3">Unexpected Error</p>
        <h1
          className="font-serif text-h1 mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          Something went wrong.
        </h1>
        <p
          className="text-body mb-8 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          This page hit an unexpected issue. You can try reloading it or return
          home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw size={15} />
            Try Again
          </button>
          <Link href="/" className="btn-ghost">
            <ArrowLeft size={15} />
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

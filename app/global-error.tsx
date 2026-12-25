"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAFAF8",
          color: "#1A1917",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: 420, textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 500, marginBottom: 12 }}>
            Something went wrong
          </h1>
          <p style={{ color: "#57534E", marginBottom: 24, lineHeight: 1.6 }}>
            A critical error occurred while loading this page. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              backgroundColor: "#B24C2E",
              color: "#fff",
              border: "none",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}

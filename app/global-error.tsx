"use client";

import { useEffect } from "react";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({ error, reset }: GlobalErrorPageProps) {
  useEffect(() => {
    console.error("StudyJatra global error", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          background: "#f7f4ee",
          color: "#1d2f2d",
          fontFamily: "Arial, sans-serif",
          margin: 0,
        }}
      >
        <main
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            minHeight: "100vh",
            padding: "24px",
          }}
        >
          <section
            style={{
              background: "#ffffff",
              border: "1px solid #ddd7cb",
              borderRadius: "24px",
              boxShadow: "0 16px 40px rgba(29, 47, 45, 0.08)",
              maxWidth: "640px",
              padding: "40px",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#87531e", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", margin: 0, textTransform: "uppercase" }}>
              StudyJatra
            </p>
            <h1 style={{ fontSize: "36px", lineHeight: 1.1, margin: "18px 0 0" }}>
              We could not open the app.
            </h1>
            <p style={{ color: "#5d6e6b", lineHeight: 1.6, margin: "20px 0 0" }}>
              Please try again. If this keeps happening, return later and share the
              reference below with the StudyJatra team.
            </p>
            {error.digest ? (
              <p style={{ color: "#5d6e6b", fontSize: "12px", margin: "16px 0 0" }}>
                Reference: {error.digest}
              </p>
            ) : null}
            <button
              type="button"
              onClick={reset}
              style={{
                background: "#1d5f55",
                border: 0,
                borderRadius: "999px",
                color: "#ffffff",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: 700,
                marginTop: "28px",
                padding: "12px 20px",
              }}
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}

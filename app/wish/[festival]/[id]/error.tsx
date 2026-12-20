"use client";
export default function Failed({ reset }: { reset: () => void }) {
  return (
    <main className="paper">
      <h1>We couldn’t open this greeting</h1>
      <p>
        Check your connection and try the link again. Your greeting may still be
        available.
      </p>
      <button className="primary" onClick={reset}>
        Try again
      </button>
      <a href="/contact">Contact support</a>
    </main>
  );
}

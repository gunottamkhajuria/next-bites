"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="state-box">
      <div className="state-emoji">😵</div>
      <h1>Something went wrong</h1>
      <p>{error.message || "An unexpected error occurred."}</p>
      <button className="state-btn" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
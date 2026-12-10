import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-box">
      <div className="state-emoji">🍽️</div>
      <h1>Recipe not found</h1>
      <p>We couldn&apos;t find the page you were looking for.</p>
      <Link href="/" className="state-btn">← Back to all recipes</Link>
    </main>
  );
}
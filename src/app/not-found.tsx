import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell section">
      <h1 className="h-section">No record found at this address</h1>
      <p className="lede mt-5">The page may have moved, or the link may be mistyped.</p>
      <Link href="/" className="btn mt-8">Back to the homepage</Link>
    </section>
  );
}

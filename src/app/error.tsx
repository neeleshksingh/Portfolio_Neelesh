"use client";

export default function ErrorPage() {
  return (
    <section className="shell section">
      <h1 className="h-section">This page failed to load</h1>
      <p className="lede mt-5">Reload to try again. If it keeps happening, the rest of the site should still work.</p>
      <button type="button" className="btn mt-8" onClick={() => window.location.reload()}>Reload the page</button>
    </section>
  );
}

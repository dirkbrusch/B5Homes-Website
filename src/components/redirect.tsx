import Link from "@/components/link";

/** Static-export friendly redirect for old URLs (instant meta refresh + visible link). */
export function Redirect({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={to} />
      <section className="wrap-narrow py-48 text-center">
        <p className="lead">This page has moved.</p>
        <Link href={to} className="btn btn-primary mt-6">
          Go to {label}
        </Link>
      </section>
    </>
  );
}

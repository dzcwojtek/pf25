import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav page="other" />
      <main id="main" className="column pt-14 lg:pt-[23vh]">
        <h1 className="text-[length:calc(32*var(--u))] font-semibold tracking-[calc(-1.5*var(--u))] text-ink">nothing here/</h1>
        <p className="pt-3 text-xl tracking-[calc(-1*var(--u))]">This page doesn&apos;t exist. <Link href="/" className="dash text-muted">Back to the homepage</Link></p>
      </main>
    </>
  );
}

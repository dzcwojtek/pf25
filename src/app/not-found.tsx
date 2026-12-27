import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav page="other" />
      <main id="main" className="column pt-14 lg:pt-[23vh]">
        <h1 className="text-[32px] font-semibold tracking-[-1.5px] text-ink">nothing here/</h1>
        <p className="pt-3 text-xl tracking-[-1px]">This page doesn&apos;t exist. <Link href="/" className="dash text-muted">Back to the homepage</Link></p>
      </main>
    </>
  );
}

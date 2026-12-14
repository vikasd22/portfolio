import Link from "next/link";

export default function NotFound() {
  return (
    <div className="gutter flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404</p>
      <h1 className="display mt-6 text-[clamp(3rem,10vw,9rem)]">Nothing here.</h1>
      <Link href="/work" className="link-u mt-10 self-start text-lg">
        Back to the work
      </Link>
    </div>
  );
}

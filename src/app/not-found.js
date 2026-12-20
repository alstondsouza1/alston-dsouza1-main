import Link from "next/link";

export const metadata = {
  title: "Page not found | Alston Dsouza",
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-950 px-6 text-center text-white">
      <div className="max-w-lg">
        <p className="text-sm font-bold tracking-widest text-gray-400">404</p>

        <h1 className="mt-3 text-3xl font-bold">This page does not exist</h1>

        <p className="mt-4 leading-relaxed text-gray-300">
          The link may be out of date. Visit the home page or explore the
          project case studies.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-white px-6 py-3 font-bold text-black transition hover:bg-gray-300"
          >
            Back home
          </Link>

          <Link
            href="/#projects"
            className="rounded-full border border-white px-6 py-3 font-bold text-white transition hover:bg-white hover:text-black"
          >
            View projects
          </Link>
        </div>
      </div>
    </main>
  );
}

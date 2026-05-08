import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-shell grid min-h-[70vh] place-items-center text-center">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Article not found</h1>
        <p className="mt-3 text-gray-400">The page you are looking for does not exist.</p>
        <Link className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}

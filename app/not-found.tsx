import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      role="main"
      aria-labelledby="not-found-title"
      className="flex min-h-screen flex-col items-center justify-center"
    >
      <h1 id="not-found-title" className="text-4xl font-bold" aria-label="404 Page Not Found">
        404
      </h1>

      <p
        className="mt-2 text-gray-600"
        aria-live="polite"
        aria-label="The page you are looking for does not exist"
      >
        The page you are looking for does not exist
      </p>

      <Link
        href="/"
        aria-label="Go back to home page"
        className="mt-4 text-blue-600 underline focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Go Home
      </Link>
    </main>
  );
}

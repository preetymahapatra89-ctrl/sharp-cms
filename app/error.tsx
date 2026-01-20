'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main
      role="alert"
      aria-labelledby="error-title"
      aria-describedby="error-description"
      className="flex min-h-screen flex-col items-center justify-center text-center"
    >
      <h1 id="error-title" className="text-3xl font-bold" aria-label="Application error">
        Something went wrong
      </h1>

      <p
        id="error-description"
        className="mt-2 text-gray-600"
        aria-live="assertive"
        aria-label="Error message"
      >
        {error.message || 'Unexpected error occurred'}
      </p>

      <button
        type="button"
        onClick={reset}
        aria-label="Retry loading the page after an error"
        className="mt-4 rounded bg-red-600 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        Try Again
      </button>
    </main>
  );
}

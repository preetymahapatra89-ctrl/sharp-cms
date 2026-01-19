import Link from 'next/link';

export default function Pagination({
  currentPage,
  totalPages,
  search,
}: {
  currentPage: number;
  totalPages: number;
  search?: string;
}) {
  if (totalPages <= 1) return null;

  const createUrl = (page: number) => `/blog?page=${page}${search ? `&search=${search}` : ''}`;

  return (
    <nav className="flex justify-center gap-2 mt-10" aria-label="Blog pagination">
      {currentPage > 1 && (
        <Link
          href={createUrl(currentPage - 1)}
          className="px-4 py-2 border rounded"
          aria-label="Go to previous page"
        >
          ← Prev
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={createUrl(page)}
          className={`px-4 py-2 border rounded ${
            page === currentPage ? 'bg-black text-white' : 'hover:bg-gray-100'
          }`}
          aria-label={`Go to page ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={createUrl(currentPage + 1)}
          className="px-4 py-2 border rounded"
          aria-label="Go to next page"
        >
          Next →
        </Link>
      )}
    </nav>
  );
}

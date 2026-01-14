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
    <div className="flex justify-center gap-2 mt-10">
      {currentPage > 1 && (
        <Link href={createUrl(currentPage - 1)} className="px-4 py-2 border rounded">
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
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link href={createUrl(currentPage + 1)} className="px-4 py-2 border rounded">
          Next →
        </Link>
      )}
    </div>
  );
}

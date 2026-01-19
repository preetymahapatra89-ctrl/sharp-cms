import Link from 'next/link';
import { getBlogPosts } from '@/lib/get-blogs';
import { BlogPosts } from '@/types/BlogPosts';
import Pagination from '@/components/Pagination';
import { PAGE_SIZE } from '@/constants/pagination';

// const PAGE_SIZE = 3;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  // ✅ unwrap searchParams
  const { page, search } = await searchParams;

  const currentPage = Number(page) || 1;
  const searchQuery = search || '';

  const { blogs, pagination } = await getBlogPosts(currentPage, PAGE_SIZE, searchQuery);

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-6">Blogs</h1>

      {/* Search */}
      <form className="mb-8" role="search" aria-label="Search blog posts">
        <input
          name="search"
          defaultValue={searchQuery}
          placeholder="Search blogs..."
          aria-label="Search blogs"
          className="w-full border px-4 py-2 rounded"
        />
      </form>

      <ul className="space-y-6" aria-label="Blog posts list">
        {blogs.length === 0 && <p className="text-gray-500">No blogs found.</p>}

        {blogs.map((blog: BlogPosts) => (
          <li key={blog.documentId ?? blog.id} className="border-b pb-4">
            <article aria-labelledby={`blog-title-${blog.title}`}>
              <h2 className="text-xl font-semibold mb-1">{blog.title}</h2>

              <p className="text-xs text-gray-500 mb-2">
                Published At {new Date(blog.publishedAt).toLocaleDateString('en-IN')}
              </p>

              <Link
                href={`/blog/${blog.slug}`}
                className="text-blue-600 hover:underline"
                aria-label={`Read more about ${blog.title}`}
              >
                Read More →
              </Link>
            </article>
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={pagination.page}
        totalPages={pagination.pageCount}
        search={searchQuery}
      />
    </main>
  );
}

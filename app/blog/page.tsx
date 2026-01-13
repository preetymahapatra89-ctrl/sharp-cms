import Link from 'next/link';
import { getBlogPosts } from '@/lib/get-blogs';
import { BlogPosts } from '@/types/BlogPosts';

export default async function BlogPage() {
  const blogs: BlogPosts[] = await getBlogPosts();

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-8">Blogs</h1>
      <ul className="space-y-6">
        {blogs.map((blog) => (
          <li key={blog.documentId ?? blog.id} className="border-b pb-4">
            <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
            <h4 className="text-gray-500  text-xs">
              {' '}
              Published At:{' '}
              <span>
                {new Date(blog.publishedAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </h4>

            <Link href={`/blog/${blog.slug}`} className="text-blue-600 font-medium hover:underline">
              Read More →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

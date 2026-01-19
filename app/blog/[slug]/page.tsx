import Image from 'next/image';
import { getBlog } from '@/lib/blog-details';
import { notFound } from 'next/navigation';
import { BlogDetailsPageProps } from '@/types/BlogDetails';
import Link from 'next/link';

const STRAPI_URL = process.env.STRAPI_URL;
export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) {
    notFound();
  }

  const { title, content, Photo, team_member } = blog;

  return (
    <section className="px-6 py-16 max-w-5xl mx-auto" aria-labelledby="blog-title">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-4xl font-bold">{title}</h1>
      </div>

      {/* Image */}
      {Photo?.url && (
        <Image
          src={`${STRAPI_URL}${Photo.url}`}
          alt={Photo.alternativeText || title}
          width={300}
          height={300}
          className="max-h-200 object-cover rounded-xl mb-8"
          aria-label={`Image for article ${title}`}
          unoptimized
        />
      )}

      {/* Description */}
      <p className="text-lg text-gray-700 leading-relaxed mb-6" aria-label="Article content">
        {content}
      </p>
      {team_member?.name && (
        <span>
          By{' '}
          <Link
            href={`/members/${team_member.documentId}`}
            aria-label={`View profile of ${team_member.name}`}
            className="text-blue-600 font-medium hover:underline"
          >
            {team_member.name}
          </Link>
        </span>
      )}
    </section>
  );
}

import Image from 'next/image';
import { getMember } from '@/lib/member-details';
import { notFound } from 'next/navigation';
import { MemberDetailsPageProps } from '@/types/MemberDetails';

const STRAPI_URL = process.env.STRAPI_URL;
export default async function MemberDetailsPage({ params }: MemberDetailsPageProps) {
  const { documentId } = await params;
  const member = await getMember(documentId);
  console.log('ghgh', member);
  if (!member) {
    notFound();
  }

  const { name, Bio, designation, photo, publishedAt } = member;

  return (
    <main className="max-w-3xl mx-auto px-4 py-10" aria-labelledby="member-name">
      <h1 className="text-3xl font-extrabold mb-2" id="member-name">
        {name}
      </h1>
      {photo?.url && (
        <Image
          src={`${STRAPI_URL}${photo.url}`}
          alt={name}
          width={200}
          height={200}
          className="max-h-200 object-cover rounded-xl mb-8"
          aria-label={`Profile image of ${name}`}
          unoptimized
        />
      )}

      <p className="text-lg text-gray-600 mb-4" aria-label="Member designation">
        Designation: {designation}
      </p>

      {publishedAt && (
        <p className="text-sm text-gray-500 mb-6" aria-label="Member Joining Date">
          Joined on{' '}
          {new Date(publishedAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </p>
      )}

      <section className="prose max-w-none" aria-label="Member biography">
        <p>{Bio}</p>
      </section>
    </main>
  );
}

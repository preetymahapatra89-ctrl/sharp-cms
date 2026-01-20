import Image from 'next/image';
import { getService } from '@/lib/service-details';
import { notFound } from 'next/navigation';
import { ServiceDetailsPageProps } from '@/types/ServiceDetails';

const STRAPI_URL = process.env.STRAPI_URL;
export default async function ServiceDetailsPage({ params }: ServiceDetailsPageProps) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) {
    notFound();
  }

  const { title, description, price, image, icon } = service;

  return (
    <section className="px-6 py-16 max-w-5xl mx-auto" aria-labelledby="service-title">
      {/* Header */}
      <header className="flex items-center gap-4 mb-6" id="service-title">
        {icon?.url && (
          <Image
            src={`${STRAPI_URL}${icon.url}`}
            alt={icon.alternativeText || title}
            width={icon.width || 48}
            height={icon.height || 48}
            unoptimized
          />
        )}

        <h1 className="text-4xl font-bold">{title}</h1>
      </header>

      {/* Image */}
      {image?.url && (
        <Image
          src={`${STRAPI_URL}${image.url}`}
          alt={image.alternativeText || title}
          width={300}
          height={300}
          className="max-h-200 object-cover rounded-xl mb-8"
          unoptimized
        />
      )}

      {/* Description */}
      <p className="text-lg text-gray-700 leading-relaxed mb-6" aria-label="Service descripton">
        {description}
      </p>

      {/* Price */}
      {price && (
        <div
          className="text-2xl font-semibold text-blue-600"
          aria-label={`Service price ${price} dollars`}
        >
          Pay only ${price}
        </div>
      )}
    </section>
  );
}

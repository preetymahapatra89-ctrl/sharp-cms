import Link from 'next/link';
import Image from 'next/image';
import { Service } from '@/types/Service';
const STRAPI_URL = process.env.STRAPI_URL;
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      key={service.id}
      href={`/services/${service.slug}`}
      className="block"
      aria-label={`View service ${service.title}`}
    >
      <article className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          {service.icon && (
            <Image
              src={`${STRAPI_URL}${service.icon.url}`}
              alt={service.icon.alternativeText || service.title}
              width={service.icon.width || 64}
              height={service.icon.height || 64}
              className="mb-4"
              unoptimized
            />
          )}
          <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
        </div>
      </article>
    </Link>
  );
}

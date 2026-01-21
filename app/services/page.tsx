import { getServices } from '../../lib/get-services';
import ServiceCard from '../../components/ServiceCard';
import { Service } from '@/types/Service';

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const services: Service[] = await getServices();
  return (
    <section className="min-h-screen px-6 py-16" aria-labelledby="services">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4" id="services">
          Our Services
        </h1>
        <p className="text-center text-gray-600 mb-12" aria-label="Services section description">
          We provide end-to-end solutions to build and scale your digital presence.
        </p>
        <div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="List of services"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

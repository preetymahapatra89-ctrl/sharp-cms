import { getServices } from '../../lib/get-services';
import ServiceCard from '../../components/ServiceCard';
import { Service } from '@/types/Service';

export default async function ServicesPage() {
  const services: Service[] = await getServices();
  return (
    <section className="min-h-screen px-6 py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Our Services</h1>
        <p className="text-center text-gray-600 mb-12">
          We provide end-to-end solutions to build and scale your digital presence.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

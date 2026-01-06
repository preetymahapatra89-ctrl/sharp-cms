import Image from 'next/image';

export default function HomePage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      <Image src="/cms.png" alt="Home Page Background" fill priority className="object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          SharpCMS is a modern headless content management system
        </h1>

        <p className="text-base md:text-lg text-gray-200 mb-6">
          designed to help businesses create, manage, and deliver content with speed and precision.
          Built for flexibility and scalability, SharpCMS separates content from presentation,
          allowing seamless integration with websites, mobile apps, and digital platforms. With an
          intuitive admin interface and powerful API-driven architecture, SharpCMS enables teams to
          collaborate efficiently while giving developers full control over frontend experiences.
          From managing company information and services to publishing blogs and handling customer
          interactions, SharpCMS streamlines content workflows without compromising performance or
          security. SharpCMS is ideal for organizations that value clean architecture, fast
          development, and future-ready digital experiences.
        </p>

        <a
          href="/contact"
          className="inline-block bg-yellow-400 text-blue-900
                     font-semibold px-6 py-3 rounded-md
                     hover:bg-yellow-300 transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}

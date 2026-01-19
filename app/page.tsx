import Image from 'next/image';

export default function HomePage() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center"
      aria-labelledby="hero-heading"
    >
      {/* Background image (decorative) */}
      <Image src="/cms.png" alt="" fill priority className="object-cover" aria-hidden="true" />

      {/* Overlay (decorative) */}
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 id="hero-heading" className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          SharpCMS is a modern headless content management system
        </h1>

        <p
          className="text-base md:text-lg text-gray-200 mb-6"
          aria-label="Hero section description"
        >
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
          aria-label="Contact us to get in touch"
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

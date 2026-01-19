export const metadata = {
  title: 'About Us',
  description: 'Learn more about our company, mission, and values.',
};

export default function AboutPage() {
  return (
    <section className="bg-white dark:bg-gray-950" aria-labelledby="about-page-section">
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 id="about-page-title" className="text-4xl font-bold text-gray-900 dark:text-white">
            About Us
          </h1>
          <p
            className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            aria-label="Company introduction"
          >
            We build modern, scalable, and user-friendly digital experiences.
          </p>
        </header>

        {/* Content */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          aria-label="About company content"
        >
          {/* Text */}
          <section aria-labelledby="who-we-are-title">
            <h2
              id="who-we-are-title"
              className="text-2xl font-semibold text-gray-900 dark:text-white mb-4"
            >
              Who We Are
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We are a passionate team of developers, designers, and problem solvers dedicated to
              creating high-quality web applications.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Our focus is on clean code, performance, and delivering meaningful solutions that help
              businesses grow.
            </p>
          </section>

          {/* Values */}
          <section
            className="bg-gray-100 dark:bg-gray-900 rounded-xl p-8"
            aria-labelledby="our-values-title"
          >
            <h3
              id="our-values-title"
              className="text-xl font-semibold text-gray-900 dark:text-white mb-6"
            >
              Our Values
            </h3>

            <ul aria-label="Company values list" className="space-y-4">
              <li className="flex gap-3">
                <span className="text-blue-600" aria-hidden="true">
                  ✔
                </span>
                <span className="text-gray-700 dark:text-gray-300">Quality-driven development</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600" aria-hidden="true">
                  ✔
                </span>
                <span className="text-gray-700 dark:text-gray-300">User-first design approach</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600" aria-hidden="true">
                  ✔
                </span>
                <span className="text-gray-700 dark:text-gray-300">
                  Transparency and collaboration
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600" aria-hidden="true">
                  ✔
                </span>
                <span className="text-gray-700 dark:text-gray-300">
                  Continuous learning and improvement
                </span>
              </li>
            </ul>
          </section>
        </div>

        {/* CTA */}
        <div className="text-center mt-16" aria-label="Call to action">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Want to work with us?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Let’s build something amazing together.
          </p>
          <a
            href="/contact"
            aria-label="Contact us page"
            className="inline-block px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

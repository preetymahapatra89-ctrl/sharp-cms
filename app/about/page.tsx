export const metadata = {
  title: 'About Us',
  description: 'Learn more about our company, mission, and values.',
};

export default function AboutPage() {
  return (
    <section className="bg-white dark:bg-gray-950">
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">About Us</h1>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We build modern, scalable, and user-friendly digital experiences.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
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
          </div>

          {/* Values */}
          <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Our Values</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span className="text-gray-700 dark:text-gray-300">Quality-driven development</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span className="text-gray-700 dark:text-gray-300">User-first design approach</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span className="text-gray-700 dark:text-gray-300">
                  Transparency and collaboration
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✔</span>
                <span className="text-gray-700 dark:text-gray-300">
                  Continuous learning and improvement
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Want to work with us?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Let’s build something amazing together.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

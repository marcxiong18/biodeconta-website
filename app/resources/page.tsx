import Link from "next/link";

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Resources & Insights
          </h1>
          <p className="text-lg text-[var(--color-brand-50)] max-w-2xl mx-auto">
            Technical documentation, guides, and industry insights for bio decontamination professionals
          </p>
        </div>
      </section>

      {/* Technical Articles Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Technical Articles
            </h2>
            <p className="text-lg text-gray-600">
              In-depth guides on cleanroom standards, glove integrity testing, and decontamination protocols
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <span className="inline-block bg-[var(--color-brand-100)] text-[var(--color-brand)] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Technical Guide
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  ISO 14644-7: Glove Integrity Testing Standards
                </h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Comprehensive overview of ISO 14644-7 requirements for cleanroom glove integrity testing methods, procedures, and compliance verification.
                </p>
                <a
                  href="#"
                  className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors text-sm"
                >
                  Read More →
                </a>
              </div>
            </div>

            {/* Article 2 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <span className="inline-block bg-[var(--color-brand-100)] text-[var(--color-brand)] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Regulatory Guide
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  EU GMP Annex 1: Sterile Manufacture Requirements
                </h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Guide to EU GMP Annex 1 requirements for sterile manufacturing, including cleanroom classifications and decontamination protocols.
                </p>
                <a
                  href="#"
                  className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors text-sm"
                >
                  Read More →
                </a>
              </div>
            </div>

            {/* Article 3 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <span className="inline-block bg-[var(--color-brand-100)] text-[var(--color-brand)] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Best Practices
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Hydrogen Peroxide Vapor Decontamination Best Practices
                </h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Practical guidance on optimizing VHP decontamination cycles, troubleshooting common challenges, and achieving consistent results.
                </p>
                <a
                  href="#"
                  className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors text-sm"
                >
                  Read More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Case Studies
            </h2>
            <p className="text-lg text-gray-600">
              Real-world applications and successful implementations of Biodeconta solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study 1 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Pharmaceutical Manufacturing Facility
                </h3>
                <p className="text-gray-600 mb-6">
                  Implementation of integrated glove integrity testing and VHP decontamination systems in a multi-suite manufacturing operation, achieving 99.99% compliance with ISO 14644-7 standards.
                </p>
                <a
                  href="#"
                  className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
                >
                  Read Case Study →
                </a>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Biotech Research Institute
                </h3>
                <p className="text-gray-600 mb-6">
                  Deployment of biological safety cabinet specific decontamination system (Worker Bee) with validation monitoring, improving safety protocols and reducing downtime by 40%.
                </p>
                <a
                  href="#"
                  className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
                >
                  Read Case Study →
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              More case studies coming soon. Contact us to discuss your specific requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Application Notes Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Application Notes
            </h2>
            <p className="text-lg text-gray-600">
              Technical specifications and application guidance for specific use cases
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* App Note 1 */}
            <div className="p-6 border border-gray-200 rounded-lg hover:border-[var(--color-brand)] transition-colors">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Isolator Decontamination Validation
              </h3>
              <p className="text-gray-600 mb-4">
                Step-by-step validation procedure for pharmaceutical isolators using hydrogen peroxide vapor systems.
              </p>
              <a href="#" className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors">
                Download PDF →
              </a>
            </div>

            {/* App Note 2 */}
            <div className="p-6 border border-gray-200 rounded-lg hover:border-[var(--color-brand)] transition-colors">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Biological Safety Cabinet Decontamination
              </h3>
              <p className="text-gray-600 mb-4">
                Application note for rapid decontamination of BSL-2 biological safety cabinets with Worker Bee system.
              </p>
              <a href="#" className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors">
                Download PDF →
              </a>
            </div>

            {/* App Note 3 */}
            <div className="p-6 border border-gray-200 rounded-lg hover:border-[var(--color-brand)] transition-colors">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Multi-Chamber Cleanroom Validation
              </h3>
              <p className="text-gray-600 mb-4">
                Guide for validating H2O2 vapor penetration and distribution in complex multi-chamber facility layouts.
              </p>
              <a href="#" className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors">
                Download PDF →
              </a>
            </div>

            {/* App Note 4 */}
            <div className="p-6 border border-gray-200 rounded-lg hover:border-[var(--color-brand)] transition-colors">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                GMP Compliance Documentation
              </h3>
              <p className="text-gray-600 mb-4">
                Template and guidance for creating GMP-compliant decontamination cycle documentation and batch records.
              </p>
              <a href="#" className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors">
                Download PDF →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Looking for More Information?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Subscribe to our newsletter for technical updates, webinars, and industry insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-[var(--color-brand)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="#"
              className="inline-block border-2 border-[var(--color-brand)] text-[var(--color-brand)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-50)] transition-colors"
            >
              Subscribe to Updates
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

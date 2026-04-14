import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--color-brand-50)] via-blue-50 to-[var(--color-brand-100)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-brand)] mb-6 leading-tight">
              Precision Biosafety Solutions for Sterile Environments
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 mb-8 max-w-2xl">
              Advanced glove integrity testing and hydrogen peroxide vapor decontamination systems for pharmaceutical, biotech, and healthcare facilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-block bg-[var(--color-brand)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-dark)] transition-colors text-center"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="inline-block border-2 border-[var(--color-brand)] text-[var(--color-brand)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-50)] transition-colors text-center"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Product Solutions
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive bio decontamination and testing systems for controlled environments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Glove Testers */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Glove Integrity Testers
              </h3>
              <p className="text-gray-600 mb-6">
                Advanced pressure decay testing systems for pharmaceutical and cleanroom environments.
              </p>
              <Link
                href="/products#glove-testers"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Learn More →
              </Link>
            </div>

            {/* VHP Generators */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                VHP Generators
              </h3>
              <p className="text-gray-600 mb-6">
                Hydrogen peroxide vapor systems for efficient decontamination of enclosed spaces.
              </p>
              <Link
                href="/products#vhp-generators"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Learn More →
              </Link>
            </div>

            {/* Validation Systems */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Validation Systems
              </h3>
              <p className="text-gray-600 mb-6">
                Real-time monitoring sensors for environmental validation and compliance.
              </p>
              <Link
                href="/products#validation-systems"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Biodeconta */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Biodeconta
            </h2>
            <p className="text-lg text-gray-600">
              Trusted technology and local expertise you can count on
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold">LG6</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                LG6 Decontamination
              </h3>
              <p className="text-gray-600">
                Achieves pharmaceutical-grade sterility assurance levels through validated H2O2 vapor processes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.218c0 1.264-.534 2.47-1.457 3.315l-2.668 2.52a3.066 3.066 0 01-4.561 0l-2.668-2.52c-.923-.845-1.457-2.051-1.457-3.315V6.517a3.066 3.066 0 012.812-3.062zM9 13a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                ISO 14644-7 Compliant
              </h3>
              <p className="text-gray-600">
                Systems validated to international cleanroom standards for glove integrity testing.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5.951-1.429 5.951 1.429a1 1 0 001.169-1.409l-7-14z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Canadian Support
              </h3>
              <p className="text-gray-600">
                Based in Port Moody, BC with dedicated technical support for North American customers.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.218c0 1.264-.534 2.47-1.457 3.315l-2.668 2.52a3.066 3.066 0 01-4.561 0l-2.668-2.52c-.923-.845-1.457-2.051-1.457-3.315V6.517a3.066 3.066 0 012.812-3.062zM9 13a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Proven Technology
              </h3>
              <p className="text-gray-600">
                Years of R&D and field deployment across pharmaceutical and biotech facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg text-gray-700 font-semibold">
            Trusted by pharmaceutical, biotech, and healthcare facilities across North America
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Enhance Your Biosafety Compliance?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-white text-[var(--color-brand)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-50)] transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

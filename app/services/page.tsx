import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Bio Decontamination Services
          </h1>
          <p className="text-lg text-[var(--color-brand-50)] max-w-2xl mx-auto">
            On-site hydrogen peroxide vapor decontamination services for pharmaceutical, biotech, and healthcare facilities
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 p-8 lg:p-12 rounded-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              H2O2 Vapor Space Decontamination
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Biodeconta Canada provides professional on-site decontamination services utilizing proprietary hydrogen peroxide vapor (VHP) technology. Our services achieve LG6 sterility assurance levels, ensuring your controlled environments meet the highest pharmaceutical and biosafety standards.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you need to decontaminate manufacturing suites, biological safety cabinets, isolators, or other enclosed spaces, our certified technicians deliver reliable, GMP-compliant decontamination cycles with comprehensive documentation and validation reporting.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Decontamination Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach to ensure optimal results and regulatory compliance
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-[var(--color-brand)] text-white rounded-full font-bold mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Site Assessment
              </h3>
              <p className="text-gray-600">
                Comprehensive evaluation of your space including size, volume, configuration, and access points to design the optimal decontamination strategy.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-[var(--color-brand)] text-white rounded-full font-bold mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Equipment Setup
              </h3>
              <p className="text-gray-600">
                Our technicians install and configure the appropriate VHP generator and monitoring equipment, sealing the space according to specifications.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-[var(--color-brand)] text-white rounded-full font-bold mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Decontamination Cycle
              </h3>
              <p className="text-gray-600">
                Execution of the programmed H2O2 vapor cycle with continuous real-time monitoring of temperature, humidity, and vapor concentration.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex items-center justify-center w-12 h-12 bg-[var(--color-brand)] text-white rounded-full font-bold mb-6">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Validation & Reporting
              </h3>
              <p className="text-gray-600">
                Complete cycle documentation, air aeration, and comprehensive validation report with biological indicator results and compliance certification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Industries */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted by leading organizations in critical industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Pharmaceutical Manufacturing */}
            <div className="bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 p-8 rounded-lg border border-[var(--color-brand-100)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-brand)] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v4h8v-4zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Pharmaceutical Manufacturing
                  </h3>
                  <p className="text-gray-700">
                    Cleanroom and controlled environment decontamination for GMP-compliant production facilities.
                  </p>
                </div>
              </div>
            </div>

            {/* Biotech R&D */}
            <div className="bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 p-8 rounded-lg border border-[var(--color-brand-100)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-brand)] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v4h8v-4zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Biotech R&D
                  </h3>
                  <p className="text-gray-700">
                    Research laboratories and isolator systems requiring regular decontamination validation.
                  </p>
                </div>
              </div>
            </div>

            {/* Healthcare Facilities */}
            <div className="bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 p-8 rounded-lg border border-[var(--color-brand-100)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-brand)] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a1 1 0 001 1h12a1 1 0 001-1V6a2 2 0 00-2-2H4zm12 12H4v2a2 2 0 002 2h8a2 2 0 002-2v-2zm0-5H2V6a2 2 0 012-2h12a2 2 0 012 2v5z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Healthcare Facilities
                  </h3>
                  <p className="text-gray-700">
                    Hospital sterile processing, operating rooms, and biological safety cabinet decontamination.
                  </p>
                </div>
              </div>
            </div>

            {/* Laboratory Animal Facilities */}
            <div className="bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 p-8 rounded-lg border border-[var(--color-brand-100)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--color-brand)] text-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Laboratory Animal Facilities
                  </h3>
                  <p className="text-gray-700">
                    Animal housing and ventilation systems requiring certified decontamination protocols.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Why Choose Biodeconta Services
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-[var(--color-brand)] text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">LG6 Sterility Assurance Level</h3>
                <p className="text-gray-600 mt-2">Achieves pharmaceutical-grade decontamination meeting the highest sterility standards.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-[var(--color-brand)] text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">GMP Compliant</h3>
                <p className="text-gray-600 mt-2">Full documentation and validation reporting for regulatory compliance requirements.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-[var(--color-brand)] text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Certified Technicians</h3>
                <p className="text-gray-600 mt-2">Trained professionals with extensive experience in bio decontamination services.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-[var(--color-brand)] text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Local Support</h3>
                <p className="text-gray-600 mt-2">Based in Port Moody, BC with responsive service and support for your facility.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Schedule Your Decontamination Service
          </h2>
          <p className="text-lg text-[var(--color-brand-50)] mb-8">
            Contact our team to discuss your facility's decontamination requirements
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[var(--color-brand)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-50)] transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

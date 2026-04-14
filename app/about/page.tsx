import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            About Biodeconta
          </h1>
          <p className="text-lg text-[var(--color-brand-50)] max-w-2xl mx-auto">
            Leading the North American market with innovative bio decontamination solutions
          </p>
        </div>
      </section>

      {/* Canada-First Narrative */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-xl leading-relaxed mb-8">
              Based in <span className="font-semibold text-[var(--color-brand)]">Port Moody, British Columbia</span>, Biodeconta Innovation Tech Inc. brings world-class bio decontamination solutions to North American markets. As a Canadian-owned company, we combine rigorous scientific standards with a commitment to supporting pharmaceutical, biotech, and healthcare customers throughout Canada and the United States.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Mission
          </h2>
          <div className="bg-white p-8 lg:p-12 rounded-lg border border-[var(--color-brand)] border-l-4">
            <p className="text-xl text-gray-700 leading-relaxed">
              To provide innovative, reliable, and compliant bio decontamination solutions that enable pharmaceutical, biotech, and healthcare organizations to maintain the highest standards of biosafety, sterility assurance, and regulatory compliance in controlled environments.
            </p>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Heritage
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Built on Innovation
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Biodeconta was founded on years of dedicated research and development in bio decontamination technology. Our expertise spans hydrogen peroxide vapor systems, glove integrity testing, and environmental validation methodologies.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Our team brings deep knowledge of pharmaceutical manufacturing, cleanroom operations, and regulatory requirements to deliver solutions that meet the most demanding biosafety standards.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Serving North America
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Today, we serve the Canadian and North American market with locally-supported products and professional services. Our customers include leading pharmaceutical manufacturers, biotech companies, healthcare facilities, and research institutions.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every system we deploy and every service we provide is backed by comprehensive technical support, validation documentation, and a commitment to our customers' success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Team
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Team Photo Placeholder */}
            <div>
              <div className="w-full aspect-square bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-24 h-24 text-[var(--color-brand)] mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-[var(--color-brand)] font-medium">Team Photo</p>
                </div>
              </div>
            </div>

            {/* Team Description */}
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our team comprises experienced scientists, engineers, and technical specialists with expertise in bio decontamination, pharmaceutical operations, and regulatory compliance.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We are committed to understanding our customers' challenges and delivering solutions that combine technical excellence with practical support. Every team member is dedicated to helping your organization achieve and maintain the highest standards of biosafety and sterility assurance.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Whether you need technical consultation, system deployment, training, or validation services, our team is here to support your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            By the Numbers
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <div className="text-center p-8 bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 rounded-lg border border-[var(--color-brand-100)]">
              <div className="text-4xl font-bold text-[var(--color-brand)] mb-2">
                15+
              </div>
              <p className="text-lg text-gray-700">
                Years of R&D and Innovation
              </p>
            </div>

            {/* Stat 2 */}
            <div className="text-center p-8 bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 rounded-lg border border-[var(--color-brand-100)]">
              <div className="text-4xl font-bold text-[var(--color-brand)] mb-2">
                500+
              </div>
              <p className="text-lg text-gray-700">
                Systems Deployed Across North America
              </p>
            </div>

            {/* Stat 3 */}
            <div className="text-center p-8 bg-gradient-to-br from-[var(--color-brand-50)] to-blue-50 rounded-lg border border-[var(--color-brand-100)]">
              <div className="text-4xl font-bold text-[var(--color-brand)] mb-2">
                2
              </div>
              <p className="text-lg text-gray-700">
                Primary Markets: Canada & United States
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Safety & Compliance
              </h3>
              <p className="text-gray-700">
                Every product and service is designed and delivered to meet or exceed regulatory requirements and industry standards.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Customer Success
              </h3>
              <p className="text-gray-700">
                We are invested in the success of our customers, providing responsive support and solutions tailored to their needs.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Innovation
              </h3>
              <p className="text-gray-700">
                We continuously invest in research and development to advance bio decontamination technology and methodologies.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Integrity
              </h3>
              <p className="text-gray-700">
                We operate with transparency, honesty, and a commitment to ethical business practices in all our relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Partner with Biodeconta?
          </h2>
          <p className="text-lg text-[var(--color-brand-50)] mb-8">
            Let's discuss how we can support your biosafety and compliance objectives
          </p>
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

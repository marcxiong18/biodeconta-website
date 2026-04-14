import Link from "next/link";

interface ProductData {
  name: string;
  slug: string;
  category: string;
  description: string;
  features: string[];
  specs: Array<{ label: string; value: string }>;
}

const productDatabase: Record<string, ProductData> = {
  "gistool-50": {
    name: "GISTOOL-50",
    slug: "gistool-50",
    category: "Glove Integrity Testers",
    description:
      "Portable glove integrity tester utilizing advanced pressure decay method for pharmaceutical and cleanroom applications.",
    features: [
      "Portable and easy-to-use design for field testing",
      "Pressure decay measurement method for accurate integrity assessment",
      "Built-in battery for cordless operation",
      "GMP and ISO 14644-7 compliant",
      "Supports custom flanges for various glove types",
      "Real-time pass/fail determination",
      "Data logging and reporting capabilities",
    ],
    specs: [
      { label: "Method", value: "Pressure Decay" },
      { label: "Measurement Range", value: "0-10 PSI" },
      { label: "Accuracy", value: "±0.5% of reading" },
      { label: "Sample Size", value: "Single glove" },
      { label: "Test Duration", value: "30-60 seconds" },
      { label: "Power", value: "Rechargeable Li-ion Battery" },
      { label: "Dimensions", value: "200 x 150 x 100 mm" },
      { label: "Weight", value: "1.2 kg" },
    ],
  },
  "gistool-100": {
    name: "GISTOOL-100",
    slug: "gistool-100",
    category: "Glove Integrity Testers",
    description:
      "Multi-channel glove integrity tester for high-throughput testing of up to 4 gloves simultaneously with automated testing protocols.",
    features: [
      "Multi-channel capability - test up to 4 gloves simultaneously",
      "Automated testing protocols for consistent results",
      "High-throughput testing for production environments",
      "GMP and ISO 14644-7 compliant",
      "Integrated data management system",
      "Customizable testing parameters",
      "Pass/fail indicators with detailed reporting",
      "Network connectivity for laboratory integration",
    ],
    specs: [
      { label: "Channels", value: "4 simultaneous" },
      { label: "Method", value: "Pressure Decay" },
      { label: "Measurement Range", value: "0-10 PSI" },
      { label: "Accuracy", value: "±0.5% of reading" },
      { label: "Test Duration", value: "30-60 seconds per sample" },
      { label: "Power", value: "AC 110-240V" },
      { label: "Dimensions", value: "400 x 350 x 200 mm" },
      { label: "Weight", value: "8.5 kg" },
    ],
  },
  bumblebee: {
    name: "Bumblebee",
    slug: "bumblebee",
    category: "VHP Generators",
    description:
      "Standard hydrogen peroxide vapor generator designed for decontamination of enclosed spaces up to 50 cubic meters with intelligent airflow management.",
    features: [
      "Suitable for rooms and enclosed spaces up to 50m³",
      "Intelligent airflow management for optimal vapor distribution",
      "Hydrogen peroxide vapor generation and condensation system",
      "LG6 sterility assurance level (SAL)",
      "Programmable cycle parameters",
      "Real-time monitoring and control",
      "Compact and portable design",
      "GMP and regulatory compliant",
    ],
    specs: [
      { label: "Maximum Volume", value: "50 m³" },
      { label: "H2O2 Concentration", value: "Variable 1-8%" },
      { label: "Cycle Duration", value: "2-4 hours typical" },
      { label: "Power Required", value: "3 kW" },
      { label: "H2O2 Consumption", value: "20-30 L per cycle" },
      { label: "Dimensions", value: "1200 x 800 x 600 mm" },
      { label: "Weight", value: "180 kg" },
      { label: "SAL Achievable", value: "10⁻⁶ (LG6)" },
    ],
  },
  hornet: {
    name: "Hornet",
    slug: "hornet",
    category: "VHP Generators",
    description:
      "High-capacity hydrogen peroxide vapor generator for rapid decontamination of large rooms up to 150 cubic meters with enhanced vapor distribution.",
    features: [
      "Suitable for large rooms up to 150m³",
      "Rapid cycle capability for high-throughput operations",
      "Enhanced vapor distribution system",
      "Hydrogen peroxide vapor generation and condensation",
      "LG6 sterility assurance level (SAL)",
      "Advanced programmable control interface",
      "Multi-zone monitoring capability",
      "FDA and GMP compliant",
    ],
    specs: [
      { label: "Maximum Volume", value: "150 m³" },
      { label: "H2O2 Concentration", value: "Variable 1-8%" },
      { label: "Cycle Duration", value: "3-5 hours typical" },
      { label: "Power Required", value: "7 kW" },
      { label: "H2O2 Consumption", value: "50-80 L per cycle" },
      { label: "Dimensions", value: "1600 x 1000 x 700 mm" },
      { label: "Weight", value: "320 kg" },
      { label: "SAL Achievable", value: "10⁻⁶ (LG6)" },
    ],
  },
  "worker-bee": {
    name: "Worker Bee",
    slug: "worker-bee",
    category: "VHP Generators",
    description:
      "Specialized hydrogen peroxide vapor generator designed specifically for biological safety cabinets with compact form factor and integrated controls.",
    features: [
      "Designed specifically for biological safety cabinets (BSCs)",
      "Compact form factor for integration with existing equipment",
      "Integrated decontamination controls",
      "LG5 sterility assurance level (SAL)",
      "Rapid cycle capability (45-90 minutes)",
      "Automated hydrogen peroxide aeration",
      "Compatible with Class II and III BSCs",
      "Validated for pharmaceutical operations",
    ],
    specs: [
      { label: "Target Volume", value: "2-6 m³ (BSC)" },
      { label: "H2O2 Concentration", value: "Variable 1-6%" },
      { label: "Cycle Duration", value: "45-90 minutes typical" },
      { label: "Power Required", value: "1.5 kW" },
      { label: "H2O2 Consumption", value: "5-10 L per cycle" },
      { label: "Dimensions", value: "600 x 400 x 500 mm" },
      { label: "Weight", value: "60 kg" },
      { label: "SAL Achievable", value: "10⁻⁵ (LG5)" },
    ],
  },
  "fsm-sensor": {
    name: "FSM Sensor System",
    slug: "fsm-sensor",
    category: "Validation Systems",
    description:
      "Real-time environmental monitoring system for temperature, humidity, and H2O2 vapor concentration with multi-point validation capability.",
    features: [
      "Real-time monitoring of temperature and humidity",
      "H2O2 vapor concentration measurement",
      "Multi-point sensor deployment for comprehensive coverage",
      "Wireless data transmission and logging",
      "Integration with decontamination equipment",
      "GMP-compliant data recording",
      "Automated reporting and compliance documentation",
      "Cloud-based data management option",
    ],
    specs: [
      { label: "Temperature Range", value: "-10 to +60°C" },
      { label: "Temperature Accuracy", value: "±0.5°C" },
      { label: "Humidity Range", value: "5 to 95% RH" },
      { label: "Humidity Accuracy", value: "±2% RH" },
      { label: "H2O2 Measurement", value: "0-20 mg/L" },
      { label: "H2O2 Accuracy", value: "±5%" },
      { label: "Data Storage", value: "32 GB internal + cloud" },
      { label: "Battery Life", value: "Up to 7 days per charge" },
    ],
  },
};

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(productDatabase).map((slug) => ({
    slug,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = productDatabase[slug];

  if (!product) {
    return (
      <div className="py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Product Not Found</h1>
        <Link href="/products" className="text-[var(--color-brand)] mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0">
      {/* Breadcrumb */}
      <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 text-sm text-gray-600">
            <Link href="/products" className="hover:text-gray-900">
              Products
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Left: Image Placeholder */}
          <div className="flex items-center">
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
                <p className="text-[var(--color-brand)] font-medium">
                  {product.name} Product Image
                </p>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div>
            <div className="mb-6">
              <span className="inline-block bg-[var(--color-brand-100)] text-[var(--color-brand)] px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Key Features
              </h2>
              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3">
                    <svg
                      className="w-5 h-5 text-[var(--color-accent)] flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-[var(--color-brand)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-dark)] transition-colors text-center"
              >
                Request a Quote
              </Link>
              <a
                href="#"
                className="border-2 border-[var(--color-brand)] text-[var(--color-brand)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-50)] transition-colors text-center"
              >
                Download Specifications
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Technical Specifications
          </h2>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <tbody>
                {product.specs.map((spec, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-900 w-1/3">
                      {spec.label}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Explore More Products
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.values(productDatabase)
              .filter((p) => p.slug !== slug)
              .slice(0, 3)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.slug}
                  href={`/products/${relatedProduct.slug}`}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow group"
                >
                  <div className="h-40 bg-[var(--color-brand-50)] rounded mb-4 flex items-center justify-center">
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
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-[var(--color-brand)] transition-colors">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {relatedProduct.category}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Back to Products */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/products"
            className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
          >
            ← Back to Products
          </Link>
        </div>
      </section>
    </div>
  );
}

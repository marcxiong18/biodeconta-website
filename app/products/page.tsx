import Link from "next/link";

const productCategories = [
  {
    id: "glove-testers",
    name: "Glove Integrity Testers",
    description:
      "Portable and multi-channel pressure decay systems for pharmaceutical and cleanroom environments",
    products: [
      {
        slug: "gistool-50",
        name: "GISTOOL-50",
        description: "Portable glove integrity tester with pressure decay method",
      },
      {
        slug: "gistool-100",
        name: "GISTOOL-100",
        description: "Multi-channel glove integrity tester for high-throughput testing",
      },
    ],
  },
  {
    id: "vhp-generators",
    name: "VHP Generators",
    description:
      "Hydrogen peroxide vapor decontamination systems for pharmaceutical and biotech facilities",
    products: [
      {
        slug: "bumblebee",
        name: "Bumblebee",
        description: "Standard VHP generator for rooms up to 50m³",
      },
      {
        slug: "hornet",
        name: "Hornet",
        description: "High-capacity VHP generator for rooms up to 150m³",
      },
      {
        slug: "worker-bee",
        name: "Worker Bee",
        description: "BSC-specific VHP generator for biological safety cabinets",
      },
    ],
  },
  {
    id: "validation-systems",
    name: "Validation Systems",
    description:
      "Real-time environmental monitoring and data logging for compliance verification",
    products: [
      {
        slug: "fsm-sensor",
        name: "FSM Sensor System",
        description: "Multi-point environmental validation system with real-time monitoring",
      },
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Bio Decontamination Products
          </h1>
          <p className="text-lg text-[var(--color-brand-50)] max-w-2xl mx-auto">
            Comprehensive solutions for glove integrity testing, H2O2 vapor decontamination, and environmental validation
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-20">
          {productCategories.map((category) => (
            <div key={category.id} id={category.id}>
              <div className="mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  {category.name}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl">
                  {category.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.products.map((product) => (
                  <div
                    key={product.slug}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {/* Placeholder Image */}
                    <div className="h-48 bg-gradient-to-br from-[var(--color-brand-50)] to-[var(--color-brand-100)] flex items-center justify-center">
                      <div className="text-center">
                        <svg
                          className="w-16 h-16 text-[var(--color-brand)] mx-auto mb-2"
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
                        <p className="text-sm text-[var(--color-brand)] font-medium">
                          Product Image
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        {product.description}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need Help Selecting a Product?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Our experts can help you find the right solution for your facility
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[var(--color-brand)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

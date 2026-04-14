import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand)] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-[var(--color-brand-50)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="mailto:service@biodeconta.com" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Service Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products#glove-testers" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Glove Testers
                </Link>
              </li>
              <li>
                <Link href="/products#vhp-generators" className="hover:text-[var(--color-brand-50)] transition-colors">
                  VHP Generators
                </Link>
              </li>
              <li>
                <Link href="/products#validation-systems" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Validation Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/resources" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Technical Articles
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-brand-50)] transition-colors">
                  EU GMP Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:service@biodeconta.com" className="hover:text-[var(--color-brand-50)] transition-colors">
                  service@biodeconta.com
                </a>
              </li>
              <li className="text-sm">
                220 Brew Street, Suite 301<br />
                Port Moody, BC, Canada
              </li>
              <li>
                <a href="tel:" className="hover:text-[var(--color-brand-50)] transition-colors">
                  Contact for phone
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-brand-light)] pt-8 text-center text-sm text-[var(--color-brand-50)]">
          <p>
            Copyright &copy; 2026 Biodeconta Innovation Tech Inc. Port Moody, BC, Canada
          </p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="relative h-12 w-48 mb-6">
                <Image
                  src="/images/logo/logo-inverted.png"
                  alt="Tesla Electronics"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                {COMPANY_INFO.description}
              </p>
              <div className="space-y-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-[#0F75BC] transition-colors"
                >
                  <Mail size={18} />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-[#0F75BC] transition-colors"
                >
                  <Phone size={18} />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin size={18} />
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#0F75BC] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-bold mb-4">Our Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Mechanical Products</li>
                <li>Electrical Solutions</li>
                <li>Instrumentation</li>
                <li>Global Procurement</li>
                <li>Logistics & Shipping</li>
                <li>24/7 Support</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-[#0F75BC] transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-[#0F75BC] transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

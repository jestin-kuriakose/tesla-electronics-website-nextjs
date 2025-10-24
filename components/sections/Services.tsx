"use client";

import { motion } from "framer-motion";
import { Settings, Zap, Gauge, Check } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

const iconMap = {
  Settings: Settings,
  Zap: Zap,
  Gauge: Gauge,
};

export default function Services() {
  return (
    <Section id="services" background="white">
      <SectionHeading
        subtitle="Comprehensive product range for oil & gas and industrial applications"
      >
        Our Services & Products
      </SectionHeading>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap];

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-[#0F75BC] hover:shadow-xl transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="bg-gradient-to-br from-[#0F75BC] to-[#0A5A94] rounded-xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icon className="text-white" size={32} />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">
                {service.title}
              </h3>
              <p className="text-[#666666] mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Products List */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#0F75BC] uppercase tracking-wide mb-3">
                  Products Include:
                </h4>
                <ul className="space-y-2">
                  {service.products.map((product) => (
                    <li
                      key={product}
                      className="flex items-start gap-2 text-[#333333]"
                    >
                      <Check
                        className="text-[#0F75BC] flex-shrink-0 mt-0.5"
                        size={18}
                      />
                      <span className="text-sm">{product}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-16 bg-gradient-to-r from-[#0F75BC] to-[#0A5A94] rounded-2xl p-8 md:p-12 text-white text-center"
      >
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          Can't Find What You're Looking For?
        </h3>
        <p className="text-lg text-white/90 mb-6 max-w-3xl mx-auto">
          Our product range extends beyond what's listed here. Contact us with
          your specific requirements, and our team will source exactly what you
          need from our global network of manufacturers.
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            const element = document.querySelector("#contact");
            if (element) {
              const offset = 80;
              const elementPosition = element.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - offset;
              window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
          }}
          className="inline-flex items-center justify-center bg-white text-[#0F75BC] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
        >
          Get Custom Quote
        </a>
      </motion.div>
    </Section>
  );
}

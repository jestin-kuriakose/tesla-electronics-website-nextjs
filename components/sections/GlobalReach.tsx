"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, Package, TrendingUp } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { MARKETS } from "@/lib/constants";

export default function GlobalReach() {
  const stats = [
    {
      icon: Globe,
      value: "50+",
      label: "Countries Served",
      description: "Worldwide delivery network",
    },
    {
      icon: Package,
      value: "1000+",
      label: "Projects Completed",
      description: "Successful deliveries",
    },
    {
      icon: MapPin,
      value: "100+",
      label: "Manufacturing Partners",
      description: "Quality suppliers globally",
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Client Satisfaction",
      description: "Trusted by industry leaders",
    },
  ];

  return (
    <Section id="global" background="white">
      <SectionHeading
        subtitle="Serving industries worldwide with reliable procurement and logistics"
      >
        Global Reach, Local Expertise
      </SectionHeading>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#0F75BC] to-[#0A5A94] rounded-xl p-6 text-white text-center hover:scale-105 transition-transform duration-300"
            >
              <Icon className="mx-auto mb-3" size={40} />
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-white/80">{stat.description}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Markets & Description */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-[#1A1A1A] mb-6">
            Strategic Global Presence
          </h3>
          <p className="text-lg text-[#666666] mb-6 leading-relaxed">
            Based in Kitchener, Ontario, Canada, Tesla Electronics has
            established a robust global network that enables us to serve
            clients across multiple continents efficiently and reliably.
          </p>
          <p className="text-lg text-[#666666] mb-8 leading-relaxed">
            Our strategic partnerships with manufacturers and logistics
            providers ensure that we can source, ship, and deliver industrial
            products to even the most challenging locations while maintaining
            the highest standards of quality and compliance.
          </p>

          {/* Key Markets */}
          <div className="grid grid-cols-2 gap-4">
            {MARKETS.map((market) => (
              <div
                key={market}
                className="flex items-center gap-3 bg-[#F5F5F5] rounded-lg p-4"
              >
                <div className="bg-[#0F75BC] rounded-full p-2">
                  <MapPin className="text-white" size={20} />
                </div>
                <span className="font-semibold text-[#1A1A1A]">{market}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#F5F5F5] rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">
            Why Our Global Network Matters
          </h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-[#0F75BC] rounded-lg p-3 h-fit">
                <svg
                  className="w-6 h-6 text-white"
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
              <div>
                <h4 className="font-bold text-[#1A1A1A] mb-2">
                  Competitive Pricing
                </h4>
                <p className="text-[#666666]">
                  Access to multiple suppliers ensures the best prices for your
                  requirements
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#0F75BC] rounded-lg p-3 h-fit">
                <svg
                  className="w-6 h-6 text-white"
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
              <div>
                <h4 className="font-bold text-[#1A1A1A] mb-2">
                  Faster Delivery
                </h4>
                <p className="text-[#666666]">
                  Strategic locations reduce shipping times to your destination
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#0F75BC] rounded-lg p-3 h-fit">
                <svg
                  className="w-6 h-6 text-white"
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
              <div>
                <h4 className="font-bold text-[#1A1A1A] mb-2">
                  Regulatory Expertise
                </h4>
                <p className="text-[#666666]">
                  Deep knowledge of import/export regulations across all
                  markets
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#0F75BC] rounded-lg p-3 h-fit">
                <svg
                  className="w-6 h-6 text-white"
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
              <div>
                <h4 className="font-bold text-[#1A1A1A] mb-2">
                  Quality Assurance
                </h4>
                <p className="text-[#666666]">
                  Vetted suppliers meeting international quality standards
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

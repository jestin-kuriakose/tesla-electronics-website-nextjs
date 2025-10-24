"use client";

import { motion } from "framer-motion";
import { Globe, Shield, Clock, Award } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  const values = [
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Extensive network of manufacturers and logistics partners worldwide, ensuring access to quality products anywhere.",
    },
    {
      icon: Shield,
      title: "Complete Compliance",
      description:
        "We handle all regulations, import duties, and documentation, ensuring seamless cross-border transactions.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description:
        "Round-the-clock customer service team ready to assist with your procurement needs at any time.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description:
        "Rigorous vendor qualification and quality control processes to deliver only the best products.",
    },
  ];

  return (
    <Section id="about" background="gray">
      <SectionHeading
        subtitle="Your trusted partner in industrial procurement and logistics"
      >
        About Tesla Electronics
      </SectionHeading>

      <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-[#333333] mb-6 leading-relaxed">
            Tesla Electronics is a leading procurement and consulting company
            specializing in mechanical, electrical, and instrumentation products
            for the oil & gas industry and industrial sectors worldwide.
          </p>
          <p className="text-lg text-[#333333] mb-6 leading-relaxed">
            Based in Kitchener, Ontario, Canada, we provide comprehensive
            solutions that eliminate the complexities of international
            procurement. From initial quote requests to final delivery, we
            manage every aspect of the supply chain.
          </p>
          <p className="text-lg text-[#333333] leading-relaxed">
            Our clients benefit from our deep industry expertise, global
            manufacturer relationships, and commitment to delivering the right
            products on time, every time. We don't just supply products—we
            provide peace of mind.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#0F75BC] rounded-2xl p-8 text-white shadow-xl"
        >
          <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-1 mt-1">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <strong className="block mb-1">End-to-End Service</strong>
                <span className="text-white/90">
                  From specification to delivery, we handle everything
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-1 mt-1">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <strong className="block mb-1">Expert Sourcing</strong>
                <span className="text-white/90">
                  Access to qualified manufacturers worldwide
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-1 mt-1">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <strong className="block mb-1">Logistics Mastery</strong>
                <span className="text-white/90">
                  Customs, duties, and shipping handled seamlessly
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-1 mt-1">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div>
                <strong className="block mb-1">Industry Expertise</strong>
                <span className="text-white/90">
                  Deep understanding of oil & gas requirements
                </span>
              </div>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Value Props Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((value, index) => {
          const Icon = value.icon;
          return (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-[#0F75BC]/10 rounded-lg w-14 h-14 flex items-center justify-center mb-4">
                <Icon className="text-[#0F75BC]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
                {value.title}
              </h3>
              <p className="text-[#666666] leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

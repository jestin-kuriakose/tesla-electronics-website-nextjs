"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Search,
  ShoppingCart,
  Truck,
  ArrowRight,
} from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

const iconMap = [FileText, Search, ShoppingCart, Truck];

export default function HowItWorks() {
  return (
    <Section id="process" background="gray">
      <SectionHeading
        subtitle="Simple, transparent process from request to delivery"
      >
        How It Works
      </SectionHeading>

      {/* Process Steps */}
      <div className="relative max-w-5xl mx-auto mb-16">
        {/* Connection Line - Desktop */}
        <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0F75BC] to-[#0A5A94] z-0"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = iconMap[index];

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative flex flex-col"
              >
                {/* Step Number Circle */}
                <div className="flex flex-col items-center mb-6 relative z-10">
                  <div className="bg-gradient-to-br from-[#0F75BC] to-[#0A5A94] rounded-full w-20 h-20 flex items-center justify-center shadow-lg mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <div className="bg-[#0F75BC] text-white font-bold text-sm px-4 py-1 rounded-full">
                    Step {step.step}
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 flex-grow">
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-3 text-center">
                    {step.title}
                  </h3>
                  <p className="text-[#666666] text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Desktop */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 z-20">
                    <ArrowRight className="text-[#0F75BC]" size={24} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
      >
        <h3 className="text-2xl md:text-3xl font-bold text-center text-[#1A1A1A] mb-8">
          What You Get With Our Service
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-[#0F75BC]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#0F75BC]"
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
            <h4 className="font-bold text-[#1A1A1A] mb-2">No Hidden Costs</h4>
            <p className="text-[#666666]">
              Transparent pricing with all costs included upfront
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#0F75BC]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#0F75BC]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h4 className="font-bold text-[#1A1A1A] mb-2">Time Savings</h4>
            <p className="text-[#666666]">
              Focus on your core business while we handle procurement
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#0F75BC]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#0F75BC]"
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
            <h4 className="font-bold text-[#1A1A1A] mb-2">
              Hassle-Free Experience
            </h4>
            <p className="text-[#666666]">
              We manage all complexities of international trade
            </p>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

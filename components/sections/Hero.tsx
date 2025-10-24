"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const features = [
    "Global Procurement Network",
    "Complete Logistics Management",
    "24/7 Customer Support",
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0F75BC]/5 via-white to-[#0F75BC]/10 pt-20"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center py-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-6 leading-tight">
              Global Industrial
              <span className="text-[#0F75BC]"> Procurement</span> Made Simple
            </h1>
            <p className="text-lg md:text-xl text-[#666666] mb-8 leading-relaxed">
              End-to-end solutions for mechanical, electrical, and
              instrumentation products. We handle everything from sourcing to
              delivery, so you can focus on your operations.
            </p>

            {/* Features List */}
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="text-[#0F75BC] flex-shrink-0" size={20} />
                  <span className="text-[#333333] font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                onClick={scrollToContact}
                variant="primary"
                size="lg"
                className="group"
              >
                Request a Quote
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button
                onClick={() => {
                  const element = document.querySelector("#services");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                variant="outline"
                size="lg"
              >
                Our Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Image/Graphics */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-[#0F75BC] to-[#0A5A94] rounded-2xl p-8 shadow-2xl">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      Trusted by Industry Leaders
                    </h3>
                    <p className="text-white/90">
                      Serving oil & gas companies across the Middle East,
                      Canada, USA, and beyond
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-3xl font-bold">1000+</div>
                      <div className="text-sm text-white/80">
                        Projects Completed
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-3xl font-bold">50+</div>
                      <div className="text-sm text-white/80">Countries Served</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-3xl font-bold">24/7</div>
                      <div className="text-sm text-white/80">Support</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-3xl font-bold">100%</div>
                      <div className="text-sm text-white/80">Compliance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

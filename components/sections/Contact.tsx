"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(2, "Company name is required"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: COMPANY_INFO.email,
      link: `mailto:${COMPANY_INFO.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: COMPANY_INFO.phone,
      link: `tel:${COMPANY_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: COMPANY_INFO.location,
      link: null,
    },
    {
      icon: Clock,
      label: "Support",
      value: "24/7 Available",
      link: null,
    },
  ];

  return (
    <Section id="contact" background="gray">
      <SectionHeading
        subtitle="Get in touch with our team for quotes, inquiries, or support"
      >
        Contact Us
      </SectionHeading>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-br from-[#0F75BC] to-[#0A5A94] rounded-2xl p-8 text-white h-full">
            <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
            <p className="text-white/90 mb-8 leading-relaxed">
              Our team is ready to assist you with your procurement needs.
              Contact us today for a free quote or consultation.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-lg p-3">
                      <Icon size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-white/80 mb-1">
                        {info.label}
                      </div>
                      <div className="font-semibold">{info.value}</div>
                    </div>
                  </div>
                );

                return info.link ? (
                  <a
                    key={info.label}
                    href={info.link}
                    className="block hover:bg-white/10 rounded-lg p-3 -m-3 transition-colors duration-200"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={info.label} className="p-3 -m-3">
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <h4 className="font-bold mb-3">Why Choose Tesla Electronics?</h4>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Fast response times (within hours)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Competitive pricing with no hidden fees
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Complete procurement and logistics support
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Trusted by industry leaders globally
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                >
                  Full Name *
                </label>
                <input
                  {...register("name")}
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                >
                  Email Address *
                </label>
                <input
                  {...register("email")}
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors"
                  placeholder="john@company.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                >
                  Company Name *
                </label>
                <input
                  {...register("company")}
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors"
                  placeholder="Your Company"
                />
                {errors.company && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-[#1A1A1A] mb-2"
                >
                  Phone Number *
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
              >
                Subject *
              </label>
              <input
                {...register("subject")}
                type="text"
                id="subject"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors"
                placeholder="Quote request for..."
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-[#1A1A1A] mb-2"
              >
                Message *
              </label>
              <textarea
                {...register("message")}
                id="message"
                rows={5}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0F75BC] focus:outline-none transition-colors resize-none"
                placeholder="Please provide details about your requirements, including specifications, quantities, and delivery location..."
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {submitStatus === "success" && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                Sorry, there was an error sending your message. Please try
                again or contact us directly at {COMPANY_INFO.email}.
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              className="w-full group"
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}

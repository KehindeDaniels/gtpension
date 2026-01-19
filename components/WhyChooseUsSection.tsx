"use client";

import React from "react";

export default function WhyChooseUsSection() {
  const reasons = [
    {
      title: "PenCom Licensed",
      description:
        "Fully regulated and authorized by the National Pension Commission",
    },
    {
      title: "Consistent Returns",
      description:
        "Strong investment performance across all our fund portfolios",
    },
    {
      title: "Industry Leaders",
      description:
        "Award-winning pension fund management backed by GTCO's legacy",
    },
    {
      title: "Customer Focused",
      description: "Dedicated support team for your retirement savings journey",
    },
    {
      title: "24/7 Access",
      description:
        "Monitor your pension anytime with our mobile app and online platform",
    },
    {
      title: "Transparent Operations",
      description: "Clear communication with regular updates and reports",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-br from-orange-50 via-white to-orange-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl opacity-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Why Choose Us
          </h2>
          <div className="w-20 h-1 bg-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            We&apos;ve helped our customers with their savings and financial
            plans
          </p>
        </div>

        {/* Reasons List */}
        <div className="space-y-6 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl border-l-4 border-orange-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-8 h-8 bg-linear-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <button className="bg-linear-to-r from-orange-600 to-orange-500 text-white px-10 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
            Get Started Now
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Join thousands of satisfied customers today
          </p>
        </div>
      </div>
    </section>
  );
}

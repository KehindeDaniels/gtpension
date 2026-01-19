"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight, Shield, CheckCircle, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image - Positioned to show elderly people clearly on the right */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1920&h=1080&fit=crop"
            alt="Happy senior couple enjoying retirement together"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark overlay for text readability - even across entire image */}
          <div className="absolute inset-0 bg-linear-to-b from-gray-900/80 via-gray-900/70 to-gray-900/80"></div>
          {/* Orange brand accent overlay */}
          <div className="absolute inset-0 bg-linear-to-br from-orange-600/15 via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-32 w-full">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-orange-500 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-xl">
                Trusted. Reliable. Secure.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6">
              <span className="text-white">Making Your Pension Savings </span>
              <span className="text-orange-500">Easy</span>
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl text-gray-100 leading-relaxed mb-8 sm:mb-10 max-w-3xl mx-auto">
              We&apos;re here to help you retire the right way. Join us and
              start building a secure future for yourself today.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12 justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all transform hover:scale-105 shadow-2xl">
                Open An Account
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-bold text-base sm:text-lg transition-all">
                Transfer To GTPension
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-white/20">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                <span className="font-medium text-white text-xs sm:text-sm">
                  PenCom Licensed
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-white/20">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                <span className="font-medium text-white text-xs sm:text-sm">
                  GTCO Subsidiary
                </span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-white/20">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                <span className="font-medium text-white text-xs sm:text-sm">
                  15+ Years
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
            {/* Metric 1 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-orange-50 rounded-2xl mb-4 sm:mb-5 group-hover:bg-orange-500 transition-all duration-300 shadow-lg">
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 px-2">
                Approved Payment Providers
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-2">
                Multiple secure payment options for your convenience
              </p>
            </div>

            {/* Metric 2 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-orange-50 rounded-2xl mb-4 sm:mb-5 group-hover:bg-orange-500 transition-all duration-300 shadow-lg">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-4.41 0-8-3.59-8-8V8.5l8-4.5 8 4.5V12c0 4.41-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 px-2">
                Fully Owned by GTCO
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-2">
                Backed by Guaranty Trust Holding Company&apos; strength
              </p>
            </div>

            {/* Metric 3 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-orange-50 rounded-2xl mb-4 sm:mb-5 group-hover:bg-orange-500 transition-all duration-300 shadow-lg">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 px-2">
                Authorised By PenCom
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-2">
                Regulated by National Pension Commission
              </p>
            </div>

            {/* Metric 4 */}
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-orange-50 rounded-2xl mb-4 sm:mb-5 group-hover:bg-orange-500 transition-all duration-300 shadow-lg">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 px-2">
                Different Kind of Manager
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-2">
                We are a different kind of savings manager amongst others
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

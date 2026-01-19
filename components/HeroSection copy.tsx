"use client";
import Image from "next/image";

import { ArrowRight, Shield, TrendingUp, Users } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              <div className="inline-block">
                <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium">
                  Trusted by Over 50,000 Nigerians
                </span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Future,
                <span className="block text-orange-500 mt-2">
                  Secured Today
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Build a retirement you can look forward to with GT Pension.
                Smart investment strategies, personalized planning, and
                unwavering support for your golden years.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Open An Account
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all">
                  Learn More
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-6">
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-orange-500" />
                  <span className="text-sm text-gray-600">PenCom Licensed</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-orange-500" />
                  <span className="text-sm text-gray-600">
                    8.5% Avg. Returns
                  </span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative lg:h-150 h-100">
              <div className="absolute inset-0 bg-linear-to-br from-orange-400/20 to-orange-600/20 rounded-3xl transform rotate-3"></div>
              <div className="absolute inset-0 bg-linear-to-tl from-blue-900/10 to-transparent rounded-3xl"></div>

              <Image
                src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800&h=1000&fit=crop"
                alt="Happy retired couple"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl"
                fill
                priority
              />

              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 bg-white p-6 rounded-2xl shadow-2xl max-w-xs">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">50,000+</p>
                    <p className="text-sm text-gray-600">Active Contributors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-linear-to-r from-gray-900 to-blue-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-400">₦250B+</p>
              <p className="text-gray-300 mt-2">Assets Under Management</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-400">50K+</p>
              <p className="text-gray-300 mt-2">Active Contributors</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-400">15+</p>
              <p className="text-gray-300 mt-2">Years of Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-400">98%</p>
              <p className="text-gray-300 mt-2">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Smartphone,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function GTWorldAppSection() {
  return (
    <section className="relative bg-linear-to-br from-orange-50 via-white to-orange-50 py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-300 rounded-full blur-3xl opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-linear-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-lg">
              <Smartphone className="w-4 h-4" />
              <span>Mobile App</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              As a Guaranty Trust Pension Managers Customer,{" "}
              <span className="text-orange-500">You can:</span>
            </h2>

            <p className="text-gray-600 text-lg mb-8">
              Manage your pension seamlessly with our intuitive mobile app
            </p>

            <ul className="space-y-6 mb-10">
              <li className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-lg sm:text-xl text-gray-900 font-bold mb-1">
                    Check your pension balance anytime
                  </p>
                  <p className="text-gray-600 text-base">
                    Stay updated with real-time access to your pension funds
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-lg sm:text-xl text-gray-900 font-bold mb-1">
                    See your contributions at a glance
                  </p>
                  <p className="text-gray-600 text-base">
                    Track all your pension contributions in one place
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4 group">
                <div className="shrink-0 w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-lg sm:text-xl text-gray-900 font-bold mb-1">
                    Watch your pension savings grow
                  </p>
                  <p className="text-gray-600 text-base">
                    Monitor your investment performance and returns
                  </p>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl">
                Download App
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 rounded-xl font-bold text-base transition-all shadow-md">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image - Full bleed design */}
          <div className="order-1 lg:order-2 relative">
            {/* Glowing background card */}
            <div className="absolute inset-0 bg-linear-to-br from-orange-400 to-orange-600 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>

            {/* Main image container with full fill */}
            <div className="relative bg-linear-to-br from-orange-500 to-orange-600 rounded-3xl p-8 shadow-2xl overflow-hidden">
              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-linear(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: "32px 32px",
                  }}
                ></div>
              </div>

              {/* Image */}
              <div className="relative h-125 lg:h-150">
                <Image
                  src="/images/gtworld-app-mockup.png"
                  alt="GTWorld App showcasing pension savings"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-6 py-3 shadow-xl">
                <p className="text-orange-600 font-bold text-sm">
                  Available on iOS & Android
                </p>
              </div>
            </div>

            {/* Decorative floating elements */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Download Now</p>
                  <p className="text-sm font-bold text-gray-900">GTWorld App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

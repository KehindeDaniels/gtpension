import React from "react";
import {
  ArrowRight,
  Banknote,
  Info,
  Globe,
  Users,
  FileText,
  Building2,
  Briefcase,
  UserCircle,
  TrendingUp,
} from "lucide-react";

export default function QuickGuidesSection() {
  const guides = [
    {
      icon: <Banknote className="w-8 h-8" />,
      title: "Benefits withdrawal",
      description: "Learn how to withdraw your pension benefits",
      link: "#",
    },
    {
      icon: <Info className="w-8 h-8" />,
      title: "Multi-fund Information",
      description: "Discover our range of investment funds",
      link: "#",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Our Branches",
      description: "Find a branch location near you",
      link: "#",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Who We Are",
      description: "Learn about our company and mission",
      link: "#",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "RSA Portfolio Structure",
      description: "Understand your retirement savings structure",
      link: "#",
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Audited Financial Report",
      description: "View our latest financial statements",
      link: "#",
    },
  ];

  const helpCategories = [
    {
      icon: <UserCircle className="w-6 h-6" />,
      title: "Self Employed",
      description: "I'm interested in opening a Pension Account",
      bgColor: "from-orange-50 to-orange-100",
      borderColor: "border-orange-200",
      iconColor: "text-orange-600",
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Employed",
      description:
        "I am saving with GTPM through my employer or I want to switch to GTPM",
      bgColor: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Businesses",
      description:
        "I want a pension scheme for my organisation (micro, small, medium and large)",
      bgColor: "from-green-50 to-green-100",
      borderColor: "border-green-200",
      iconColor: "text-green-600",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Financial Advisers",
      description: "I recommend financial services for my clients",
      bgColor: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="bg-linear-to-b from-white to-gray-50">
      {/* Quick Guides Section */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
              Quick Guides
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about managing your pension
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {guides.map((guide, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-orange-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  {guide.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {guide.title}
                </h3>

                <p className="text-gray-600 mb-6">{guide.description}</p>

                <a
                  href={guide.link}
                  className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all"
                >
                  Learn more
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Can We Help Section */}
      <section className="py-16 sm:py-20 lg:py-28 bg-linear-to-br from-orange-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-600 mb-4">
              How Can We Help You Today?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your category to get personalized assistance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpCategories.map((category, index) => (
              <div
                key={index}
                className={`group relative bg-linear-to-br ${category.bgColor} rounded-2xl p-6 border-2 ${category.borderColor} hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden`}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16"></div>

                <div
                  className={`w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 ${category.iconColor} shadow-lg group-hover:scale-110 transition-transform relative z-10`}
                >
                  {category.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">
                  {category.title}
                </h3>

                <p className="text-gray-700 text-sm mb-4 leading-relaxed relative z-10">
                  {category.description}
                </p>

                <div className="flex items-center gap-2 text-gray-900 font-semibold group-hover:gap-3 transition-all relative z-10">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

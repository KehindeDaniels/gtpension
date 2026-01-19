"use client";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function FooterSection() {
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "Who we are", href: "#" },
    { name: "Equity Mortgage", href: "#" },
    { name: "Customer Feedback Survey", href: "#" },
    { name: "Forms", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "Shareholders Engagement Policy", href: "#" },
    { name: "Stakeholder Management & Communication Policy", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Approved Payments Providers", href: "#" },
  ];

  const otherLinks = [
    { name: "GTCO Plc", href: "#" },
    { name: "GTBank", href: "#" },
    { name: "Fund Managers", href: "#" },
    { name: "Payments", href: "#" },
    { name: "National Pension Commission", href: "#" },
    { name: "NBITF Enquiries", href: "#" },
    { name: "Zenith Pension Custodian", href: "#" },
    { name: "Abridged AFS", href: "#" },
    { name: "Epcoas", href: "#" },
    { name: "Whistle Blower", href: "#" },
    { name: "Remita", href: "#" },
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", name: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", name: "Twitter" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", name: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", name: "LinkedIn" },
  ];

  return (
    <footer className="bg-linear-to-br from-gray-800 via-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="w-32 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-6">
                <span className="text-white font-bold text-xl">GTCO</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4">
              About Guaranty Trust Pension Managers
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6">
              We provide long-lasting safety through our list of pension
              management services which employees can optimise for a financially
              secure retirement.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-1" />
                <p className="text-gray-400 text-sm">
                  Plot 1669, Oladipo Diya Way, Gudu District, Abuja
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <a
                  href="tel:+2341234567"
                  className="text-gray-400 text-sm hover:text-orange-500 transition-colors"
                >
                  +234 (0) 1234 567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <a
                  href="mailto:info@gtpension.com"
                  className="text-gray-400 text-sm hover:text-orange-500 transition-colors"
                >
                  info@gtpension.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-500">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-orange-500 transition-colors"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-500">
              Other Links
            </h3>
            <ul className="space-y-3">
              {otherLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-orange-500 transition-colors"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-500">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6 text-sm">
              Subscribe to our newsletter for the latest updates on pension
              management.
            </p>

            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-lg"
              >
                Subscribe
              </button>
            </form>

            {/* Trust Badges */}
            <div className="mt-8 pt-8 border-t border-gray-700">
              <p className="text-xs text-gray-500 mb-3">
                Licensed & Regulated by:
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-lg text-xs font-medium">
                  PenCom
                </span>
                <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-lg text-xs font-medium">
                  SEC
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center sm:text-left">
              © 2025 GTCO Guaranty Trust Pension Managers ltd. All rights
              reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-orange-500 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-orange-500 transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

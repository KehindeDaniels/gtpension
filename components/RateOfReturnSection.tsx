"use client";
import React, { useState } from "react";
import { TrendingUp, Calendar, Award, ChevronRight } from "lucide-react";

export default function RateOfReturnSection() {
  const [selectedFund, setSelectedFund] = useState("all");

  const fundData = [
    {
      date: "July 2025",
      fundI: "18.2958%",
      fundII: "17.5591%",
      fundIII: "15.0262%",
      fundIV: "12.4654%",
      fundV: "15.5815%",
      fundVI: "13.4462%",
      fundVIRetire: "NA",
    },
    {
      date: "August 2025",
      fundI: "18.1337%",
      fundII: "17.5449%",
      fundIII: "15.0479%",
      fundIV: "12.5263%",
      fundV: "15.6709%",
      fundVI: "13.634%",
      fundVIRetire: "NA",
    },
    {
      date: "September 2025",
      fundI: "18.6347%",
      fundII: "18.0216%",
      fundIII: "15.3878%",
      fundIV: "12.8582%",
      fundV: "15.8375%",
      fundVI: "13.9837%",
      fundVIRetire: "NA",
    },
    {
      date: "October 2025",
      fundI: "19.6389%",
      fundII: "18.5438%",
      fundIII: "15.8359%",
      fundIV: "13.1558%",
      fundV: "16.0024%",
      fundVI: "14.1661%",
      fundVIRetire: "NA",
    },
    {
      date: "November 2025",
      fundI: "18.7600%",
      fundII: "18.3451%",
      fundIII: "15.7272%",
      fundIV: "13.1323%",
      fundV: "15.9882%",
      fundVI: "14.3483%",
      fundVIRetire: "NA",
    },
    {
      date: "December 2025",
      fundI: "18.9566%",
      fundII: "18.2266%",
      fundIII: "15.8571%",
      fundIV: "13.1599%",
      fundV: "16.1269%",
      fundVI: "14.4821%",
      fundVIRetire: "NA",
    },
  ];

  const funds = [
    { id: "all", name: "All Funds", color: "orange" },
    { id: "fundI", name: "Fund I", color: "blue" },
    { id: "fundII", name: "Fund II", color: "green" },
    { id: "fundIII", name: "Fund III", color: "purple" },
    { id: "fundIV", name: "Fund IV", color: "pink" },
    { id: "fundV", name: "Fund V", color: "indigo" },
    { id: "fundVI", name: "Fund VI Active", color: "red" },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Performance Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            3-Year Rate of Return
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track the performance of our pension funds over the last 6 months
          </p>
        </div>

        {/* Fund Filter Tabs - Mobile Horizontal Scroll */}
        <div className="mb-8 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-3 min-w-max sm:min-w-0 sm:flex-wrap sm:justify-center">
            {funds.map((fund) => (
              <button
                key={fund.id}
                onClick={() => setSelectedFund(fund.id)}
                className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${
                  selectedFund === fund.id
                    ? "bg-orange-500 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {fund.name}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-hidden rounded-2xl shadow-xl border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-linear-to-r from-orange-500 to-orange-600">
                  <th className="px-6 py-4 text-left text-white font-bold">
                    DATE
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND I
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND II
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND III
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND IV
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND V
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND VI Active
                  </th>
                  <th className="px-6 py-4 text-center text-white font-bold">
                    FUND VI Retiree
                  </th>
                </tr>
              </thead>
              <tbody>
                {fundData.map((row, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-orange-50 transition-colors`}
                  >
                    <td className="px-6 py-4 font-semibold text-orange-600">
                      {row.date}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundI}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundII}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundIII}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundIV}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundV}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-900">
                      {row.fundVI}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500">
                      {row.fundVIRetire}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden space-y-4">
          {fundData.map((row, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            >
              <div className="bg-linear-to-r from-orange-500 to-orange-600 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">{row.date}</h3>
                </div>
                <ChevronRight className="w-5 h-5 text-white" />
              </div>

              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="bg-orange-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund I</p>
                  <p className="text-xl font-bold text-orange-600">
                    {row.fundI}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund II</p>
                  <p className="text-xl font-bold text-blue-600">
                    {row.fundII}
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund III</p>
                  <p className="text-xl font-bold text-green-600">
                    {row.fundIII}
                  </p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund IV</p>
                  <p className="text-xl font-bold text-purple-600">
                    {row.fundIV}
                  </p>
                </div>
                <div className="bg-indigo-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund V</p>
                  <p className="text-xl font-bold text-indigo-600">
                    {row.fundV}
                  </p>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">Fund VI Active</p>
                  <p className="text-xl font-bold text-red-600">{row.fundVI}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-50 border-2 border-orange-200 rounded-2xl px-6 py-4">
            <Award className="w-5 h-5 text-orange-600" />
            <p className="text-gray-700">
              <span className="font-bold text-orange-600">
                Consistent Growth:
              </span>{" "}
              Our funds have maintained strong performance over the years
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

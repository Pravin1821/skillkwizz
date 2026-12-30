"use client";

import type React from "react";
import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("110001");
  const [testingCentre, setTestingCentre] = useState("Centre 1");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [period, setPeriod] = useState("AM");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Message */}
        <p className="text-center text-lg">
          Great!! multiple employers have authorised you to take a skill
          assessment with SkillKwizz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: "microsoft", label: "Microsoft" },
            { id: "google", label: "Google" },
            { id: "amazon", label: "Amazon" },
          ].map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === company.id ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id ? "bg-green-500" : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: "facebook1", label: "Facebook" },
            { id: "facebook2", label: "Meta" },
          ].map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === company.id ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id ? "bg-green-500" : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-1 shrink-0" />
          <p>
            Microsoft has authorized you to take an assessment for C#, SQL
            Server, Web2.0, and React.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label htmlFor="schedule-country" className="block mb-2">
              Select Country
            </label>
            <div className="relative">
              <select
                id="schedule-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="schedule-zipcode" className="block mb-2">
              Select Zip Code
            </label>
            <div className="relative">
              <select
                id="schedule-zipcode"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="">Enter your area&apos;s Zip code</option>
                <option value="110001">110001</option>
                <option value="110002">110002</option>
                <option value="560041">560041</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="schedule-centre" className="block mb-2">
              Select Testing Centre
            </label>
            <div className="relative">
              <select
                id="schedule-centre"
                value={testingCentre}
                onChange={(e) => setTestingCentre(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="">Enter your Centre</option>
                <option value="Centre 1">Centre 1</option>
                <option value="Centre 2">Centre 2</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  aria-label="Month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  placeholder="MM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  aria-label="Day"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  placeholder="DD"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  aria-label="Year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="YYYY"
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  aria-label="Hour"
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  placeholder="03"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  aria-label="Minute"
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                  placeholder="35"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  aria-label="AM or PM"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  placeholder="AM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="px-20 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90"
          >
            Submit
          </button>
        </div>
      </form>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank you!"
        message={`Your assessment slot at ${
          testingCentre || "your selected centre"
        } (${country}${zipCode ? `, ${zipCode}` : ""}) has been scheduled.`}
      />
    </div>
  );
}

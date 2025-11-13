"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "How do solar panels work?",
        a: "Solar panels convert sunlight into electricity through photovoltaic cells. When sunlight hits the panels, it creates an electrical current that flows through an inverter, which converts it from DC to AC power for use in your home.",
      },
      {
        q: "How much do solar panels cost in the UK?",
        a: "The cost varies depending on system size and components, but typically ranges from £5,000 to £10,000 for a residential installation. We offer flexible financing options and can help you access government incentives.",
      },
      {
        q: "Will solar panels work in the UK climate?",
        a: "Yes! Solar panels work on daylight, not just direct sunlight. The UK receives sufficient solar radiation for effective solar generation, and panels actually perform better in cooler temperatures.",
      },
    ],
  },
  {
    category: "Installation",
    questions: [
      {
        q: "How long does installation take?",
        a: "Most residential installations are completed in 1-2 days. The full process from consultation to grid connection typically takes 4-8 weeks, including design, permits, and installation.",
      },
      {
        q: "Do I need planning permission?",
        a: "In most cases, no. Solar panel installation is typically considered 'permitted development' in the UK. However, we'll check if planning permission is required for your specific property.",
      },
      {
        q: "What maintenance is required?",
        a: "Solar panels require minimal maintenance. We recommend an annual inspection and occasional cleaning. Most systems come with 25-year warranties and monitoring to ensure optimal performance.",
      },
    ],
  },
  {
    category: "Savings & Returns",
    questions: [
      {
        q: "How much money will I save?",
        a: "Most homeowners save 50-70% on their electricity bills. The exact amount depends on your usage, system size, and electricity rates. We provide detailed savings projections with every quote.",
      },
      {
        q: "What is the payback period?",
        a: "Typical payback periods range from 6-10 years, depending on system size, energy usage, and available incentives. After payback, you enjoy free electricity for the remaining 15-20+ year lifespan.",
      },
      {
        q: "Can I sell excess energy back to the grid?",
        a: "Yes, through the Smart Export Guarantee (SEG) scheme. You'll earn money for excess electricity exported to the grid, further improving your return on investment.",
      },
    ],
  },
  {
    category: "Battery Storage",
    questions: [
      {
        q: "Do I need a battery with my solar panels?",
        a: "Batteries aren't essential but highly recommended. They allow you to store excess solar energy for use at night or during power cuts, maximizing self-consumption and energy independence.",
      },
      {
        q: "How long do batteries last?",
        a: "Modern lithium-ion batteries typically last 10-15 years with warranties covering this period. Tesla Powerwall, for example, comes with a 10-year warranty.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleQuestion = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Find answers to common questions about solar energy and our services
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {faqs.map((category) => (
              <a
                key={category.category}
                href={`#${category.category.toLowerCase()}`}
                className="px-6 py-2 rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-white transition"
              >
                {category.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category) => (
            <div key={category.category} id={category.category.toLowerCase()} className="mb-12">
              <h2 className="text-3xl font-bold text-dark mb-6">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const key = `${category.category}-${index}`;
                  const isOpen = openIndex === key;
                  
                  return (
                    <div key={key} className="bg-white rounded-lg shadow-md overflow-hidden">
                      <button
                        onClick={() => toggleQuestion(key)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
                      >
                        <span className="font-semibold text-dark pr-8">{item.q}</span>
                        <svg
                          className={`w-6 h-6 text-primary flex-shrink-0 transform transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-700">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-dark mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Our team is here to help answer any questions you may have about solar energy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-secondary to-accent text-white px-8 py-3 rounded-full font-semibold hover:from-accent hover:to-secondary transition shadow-md"
            >
              Contact Us
            </Link>
            <Link
              href="/quote"
              className="bg-white border-2 border-secondary text-secondary px-8 py-3 rounded-full font-semibold hover:bg-secondary hover:text-white transition"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Helpful Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/blog" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-dark mb-2">Blog & Guides</h3>
              <p className="text-gray-600 mb-3">In-depth articles about solar energy</p>
              <span className="text-secondary font-semibold">Read More →</span>
            </Link>
            <Link href="/solutions" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-dark mb-2">Our Solutions</h3>
              <p className="text-gray-600 mb-3">Explore our energy solutions</p>
              <span className="text-secondary font-semibold">Learn More →</span>
            </Link>
            <Link href="/projects" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-xl font-bold text-dark mb-2">Case Studies</h3>
              <p className="text-gray-600 mb-3">See our completed projects</p>
              <span className="text-secondary font-semibold">View Gallery →</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


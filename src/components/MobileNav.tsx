"use client";

import Link from "next/link";
import { useState } from "react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>

      {/* Slide-out Menu */}
      <div className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <img 
                src="/images/logo.png" 
                alt="El Sol Energy Solutions UK" 
                className="h-10 w-auto"
              />
              <span className="text-lg font-bold text-dark">El Sol</span>
            </div>
            <button onClick={onClose} className="text-dark">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            <Link href="/" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Home
            </Link>
            <Link href="/about" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              About Us
            </Link>

            {/* Smart Energy Solutions Accordion */}
            <div>
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className="flex justify-between items-center w-full text-dark hover:text-primary py-2 transition"
              >
                Smart Energy Solutions
                <svg
                  className={`w-4 h-4 transform transition-transform ${solutionsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {solutionsOpen && (
                <div className="ml-4 mt-2 flex flex-col space-y-2">
                  <Link href="/solutions/solar-pv" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    Solar PV Systems
                  </Link>
                  <Link href="/solutions/battery-storage" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    Battery Storage & Hybrid Systems
                  </Link>
                  <Link href="/solutions/ev-charging" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    EV Charging Solutions
                  </Link>
                  <Link href="/solutions/commercial" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    Commercial & Industrial Systems
                  </Link>
                  <Link href="/solutions/monitoring" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    System Monitoring & Maintenance
                  </Link>
                  <Link href="/solutions/amc" onClick={onClose} className="text-gray-600 hover:text-primary py-1">
                    Annual Maintenance (AMC)
                  </Link>
                </div>
              )}
            </div>

            <Link href="/products" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Products
            </Link>
            <Link href="/projects" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Projects
            </Link>
            <Link href="/clients" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Clients
            </Link>
            <Link href="/blog" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Blog
            </Link>
            <Link href="/faq" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              FAQ
            </Link>
            <Link href="/contact" onClick={onClose} className="text-dark hover:text-primary py-2 transition">
              Contact Us
            </Link>
            <Link
              href="/quote"
              onClick={onClose}
              className="bg-primary text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-green-400 transition mt-4 shadow-md"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

import Link from "next/link";
import { useState } from "react";
import MobileNav from "@/components/MobileNav";

export default function Nav() {
  const [showSolutionsDropdown, setShowSolutionsDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center transform hover:scale-105 transition-transform duration-300">
              <img 
                src="/images/logo.png" 
                alt="El Sol Energy Solutions UK" 
                className="h-16 w-auto drop-shadow-md"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <Link href="/" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/about" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              
              {/* Energy Solutions Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setShowSolutionsDropdown(true)}
                onMouseLeave={() => setShowSolutionsDropdown(false)}
              >
                <button 
                  onClick={() => setShowSolutionsDropdown(!showSolutionsDropdown)}
                  className="relative px-4 py-2 text-dark hover:text-primary transition-colors flex items-center font-medium group"
                >
                  Solutions
                  <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${showSolutionsDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
                </button>
                {showSolutionsDropdown && (
                  <div 
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-2xl py-3 border border-gray-100 animate-fade-in-down">
                      <Link 
                        href="/solutions/solar-pv" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">☀️</span>
                          <span>Solar PV Systems</span>
                        </span>
                      </Link>
                      <Link 
                        href="/solutions/battery-storage" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">🔋</span>
                          <span>Battery Storage & Hybrid</span>
                        </span>
                      </Link>
                      <Link 
                        href="/solutions/ev-charging" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">⚡</span>
                          <span>EV Charging Solutions</span>
                        </span>
                      </Link>
                      <Link 
                        href="/solutions/commercial" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">🏢</span>
                          <span>Commercial & Industrial</span>
                        </span>
                      </Link>
                      <Link 
                        href="/solutions/monitoring" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">📊</span>
                          <span>System Monitoring</span>
                        </span>
                      </Link>
                      <Link 
                        href="/solutions/amc" 
                        className="block px-5 py-3 text-dark hover:bg-gradient-to-r hover:from-primary hover:to-teal hover:text-white transition-all rounded-md mx-2 cursor-pointer"
                        onClick={() => setShowSolutionsDropdown(false)}
                      >
                        <span className="flex items-center">
                          <span className="text-2xl mr-3">🔧</span>
                          <span>Annual Maintenance</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/products" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Products
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/projects" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/clients" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Clients
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/blog" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Blog
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/faq" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                FAQ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/contact" className="relative px-4 py-2 text-dark hover:text-primary transition-colors font-medium group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-teal transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/quote"
                className="relative ml-4 px-8 py-3 bg-gradient-to-r from-primary via-teal to-secondary text-white rounded-full font-semibold overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Get Quote
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-secondary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-dark focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}


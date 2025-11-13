"use client";

import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "London",
    rating: 5,
    text: "El Sol installed our solar panels and battery storage last year. Our energy bills have dropped by 70% and the installation was seamless. Highly recommended!",
    system: "Residential Solar + Battery",
  },
  {
    id: 2,
    name: "David Miller",
    location: "Manchester",
    rating: 5,
    text: "Professional service from start to finish. The team explained everything clearly and the system has been performing even better than expected.",
    system: "Commercial Solar Installation",
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "Birmingham",
    rating: 5,
    text: "Outstanding customer service. They helped us navigate the grant process and delivered a fantastic solar solution for our home.",
    system: "Residential Solar System",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-16 bg-gradient-to-br from-secondary to-accent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-gray-300 text-lg">
            Real experiences from real customers
          </p>
        </div>

        <div className="bg-white rounded-lg p-8 md:p-12 shadow-xl relative">
          <div className="text-6xl text-primary mb-4">"</div>
          <p className="text-gray-700 text-lg mb-6 italic">{current.text}</p>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-dark text-lg">{current.name}</div>
              <div className="text-gray-600 text-sm">{current.location} • {current.system}</div>
              <div className="flex mt-2">
                {[...Array(current.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-secondary text-white p-2 rounded-full hover:bg-primary hover:text-dark transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="bg-secondary text-white p-2 rounded-full hover:bg-primary hover:text-dark transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentIndex ? "bg-primary" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


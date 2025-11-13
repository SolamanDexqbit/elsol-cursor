import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-accent via-secondary to-teal min-h-screen flex items-center">
      {/* TODO: Add background image overlay */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Smarter Energy.
            <span className="text-primary block mt-2">Sustainable Future.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Leading provider of solar energy solutions across the UK. From residential to commercial installations, 
            we power your transition to clean energy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-400 transition shadow-lg hover:shadow-xl"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/solutions"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-secondary transition"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}


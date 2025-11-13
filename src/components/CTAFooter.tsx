import Link from "next/link";

export default function CTAFooter() {
  return (
    <section className="bg-gradient-to-r from-primary via-teal to-secondary py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Ready to Go Solar?
        </h2>
        <p className="text-lg text-white mb-8">
          Get a free, no-obligation quote today and start saving on your energy bills
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-white text-secondary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            Get Your Free Quote
          </Link>
          <Link
            href="/contact"
            className="bg-dark text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-900 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}


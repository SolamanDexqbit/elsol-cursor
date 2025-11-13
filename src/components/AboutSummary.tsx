import Link from "next/link";

export default function AboutSummary() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-dark mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              El Sol Energy Solutions UK is a leading renewable energy company specializing in solar photovoltaic systems, 
              energy storage, and EV charging solutions. With over a decade of experience, we have helped thousands of 
              homes and businesses transition to clean, sustainable energy.
            </p>
            <p className="text-gray-600 text-lg mb-6">
              Our mission is to make renewable energy accessible, affordable, and reliable for everyone across the United Kingdom.
            </p>
            <Link
              href="/about"
              className="inline-block bg-gradient-to-r from-secondary to-accent text-white px-6 py-3 rounded-full font-semibold hover:from-accent hover:to-secondary transition shadow-md"
            >
              Learn More About Us
            </Link>
          </div>
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
            {/* TODO: Replace with actual image */}
            <span className="text-gray-500">Image: Solar installation team</span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">5000+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">12+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50MW+</div>
            <div className="text-gray-600">Total Capacity Installed</div>
          </div>
        </div>
      </div>
    </section>
  );
}


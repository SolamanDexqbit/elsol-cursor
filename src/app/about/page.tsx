import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">About El Sol Energy Solutions UK</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Leading the renewable energy revolution across the United Kingdom
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-dark mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2012, El Sol Energy Solutions UK has grown from a small local installer to one of the UK's 
                most trusted names in renewable energy. Our journey began with a simple mission: to make clean, 
                sustainable energy accessible to everyone.
              </p>
              <p className="text-gray-600 mb-4">
                Today, we've installed over 5,000 solar systems across the UK, helping homes and businesses reduce 
                their carbon footprint while saving thousands on energy bills.
              </p>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              {/* TODO: Add company image */}
              <span className="text-gray-500">Company Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To accelerate the UK's transition to renewable energy by providing world-class solar solutions 
                that are accessible, affordable, and reliable. We believe everyone deserves access to clean energy.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-dark mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To power 100,000 UK homes and businesses with renewable energy by 2030, creating a sustainable 
                future for generations to come while leading the industry in innovation and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-dark mb-2">Sustainability</h3>
              <p className="text-gray-600">
                Committed to reducing carbon emissions and protecting our planet for future generations
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-dark mb-2">Innovation</h3>
              <p className="text-gray-600">
                Staying at the forefront of renewable energy technology to deliver the best solutions
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-dark mb-2">Integrity</h3>
              <p className="text-gray-600">
                Transparent, honest service with customer satisfaction as our top priority
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* TODO: Replace with actual team members */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  <span className="text-gray-500">Team Member {i}</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-dark mb-1">Team Member Name</h3>
                  <p className="text-secondary mb-2">Position Title</p>
                  <p className="text-gray-600 text-sm">Brief bio and expertise area</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-dark mb-12">Certifications & Accreditations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* TODO: Add actual certification logos */}
            {['MCS Certified', 'NICEIC', 'Tesla Powerwall', 'REA Member'].map((cert) => (
              <div key={cert} className="bg-gray-100 p-6 rounded-lg">
                <div className="text-gray-600 font-semibold">{cert}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary via-teal to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Thousands of Happy Customers?</h2>
          <p className="text-white text-lg mb-8">Let's discuss how we can help you transition to renewable energy</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-white text-secondary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Get a Quote
            </Link>
            <Link
              href="/contact"
              className="bg-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-900 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

export default function ClientsPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Clients & Partners</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Trusted by thousands of homeowners and businesses across the UK
          </p>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">Our Partners & Certifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {/* TODO: Replace with actual partner logos */}
            {['Tesla', 'LG', 'SolarEdge', 'Enphase', 'MCS', 'NICEIC', 'REA', 'Solar Energy UK'].map((partner) => (
              <div key={partner} className="bg-gray-100 p-6 rounded-lg flex items-center justify-center h-32">
                <span className="text-gray-600 font-semibold text-center">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Categories */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">Who We Serve</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="text-2xl font-bold text-dark mb-3">Residential</h3>
              <p className="text-gray-600 mb-4">
                Over 4,000 UK homeowners trust us for their solar energy needs
              </p>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Detached & semi-detached homes</li>
                <li>• Terraced houses</li>
                <li>• New builds</li>
                <li>• Retrofits</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-2xl font-bold text-dark mb-3">Commercial</h3>
              <p className="text-gray-600 mb-4">
                Supporting businesses in their sustainability journey
              </p>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Offices & warehouses</li>
                <li>• Retail spaces</li>
                <li>• Manufacturing facilities</li>
                <li>• Hotels & hospitality</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🏫</div>
              <h3 className="text-2xl font-bold text-dark mb-3">Public Sector</h3>
              <p className="text-gray-600 mb-4">
                Helping public institutions reduce costs and carbon footprint
              </p>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Schools & universities</li>
                <li>• Council buildings</li>
                <li>• Healthcare facilities</li>
                <li>• Community centers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Client Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">Success Stories</h2>
          <div className="space-y-12">
            {/* TODO: Add real success stories */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className={i % 2 === 0 ? "lg:order-2" : ""}>
                  <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Client Photo {i}</span>
                  </div>
                </div>
                <div className={i % 2 === 0 ? "lg:order-1" : ""}>
                  <div className="text-sm text-secondary font-semibold mb-2">Case Study</div>
                  <h3 className="text-2xl font-bold text-dark mb-3">Client/Company Name</h3>
                  <p className="text-gray-600 mb-4">
                    "Quote from the client about their experience and results achieved with El Sol Energy Solutions."
                  </p>
                  <div className="grid grid-cols-3 gap-4 bg-light p-4 rounded-lg">
                    <div>
                      <div className="font-bold text-primary text-xl">70%</div>
                      <div className="text-sm text-gray-600">Bill Reduction</div>
                    </div>
                    <div>
                      <div className="font-bold text-primary text-xl">25kW</div>
                      <div className="text-sm text-gray-600">System Size</div>
                    </div>
                    <div>
                      <div className="font-bold text-primary text-xl">4.2yr</div>
                      <div className="text-sm text-gray-600">Payback</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary via-teal to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Thousands of Satisfied Clients</h2>
          <p className="text-white text-lg mb-8">Start your renewable energy journey today</p>
          <a
            href="/quote"
            className="inline-block bg-white text-secondary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Get Your Free Quote
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}


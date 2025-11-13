import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

const solutions = [
  {
    slug: "solar-pv",
    title: "Solar PV Systems",
    description: "Harness the power of the sun with high-efficiency solar panels designed for UK homes and businesses. Enjoy clean, renewable energy that reduces your electricity bills and carbon footprint.",
    icon: "☀️",
    features: ["Smart Home Integration", "70–90% Energy Self-Sufficiency", "25-Year Panel Life", "MCS Certified Installation"],
  },
  {
    slug: "battery-storage",
    title: "Battery Storage & Hybrid Systems",
    description: "Store excess solar energy and use it when needed — day or night. Our Anker SOLIX lithium-iron batteries (up to 30kWh) offer durability, efficiency, and advanced monitoring.",
    icon: "🔋",
    features: ["10-Year Warranty", "Smart Charge Optimization", "IP66 Rated Protection", "Up to 30kWh Capacity"],
  },
  {
    slug: "ev-charging",
    title: "EV Charging Solutions",
    description: "Charge your electric vehicle faster and smarter with solar-compatible EV chargers that integrate seamlessly with your solar system. Perfect for residential and commercial properties.",
    icon: "⚡",
    features: ["Solar Integration", "Fast Charging Technology", "Smart Scheduling", "Residential & Commercial"],
  },
  {
    slug: "commercial",
    title: "Commercial & Industrial Systems",
    description: "Hybrid solar + storage systems tailored for warehouses, offices, and factories — designed to scale and maximize ROI.",
    icon: "🏢",
    features: ["3-Phase Power Solutions", "Scalable 5kW–250kW+ Systems", "Remote Performance Monitoring", "ROI Analysis"],
  },
  {
    slug: "monitoring",
    title: "System Monitoring & Maintenance",
    description: "Stay in full control of your energy production with 24/7 real-time monitoring, preventive maintenance, and remote diagnostics.",
    icon: "📊",
    features: ["Real-Time Dashboards", "Warranty Management", "Dedicated Technical Support", "Preventive Maintenance"],
  },
  {
    slug: "amc",
    title: "Annual Maintenance (AMC)",
    description: "Keep your system performing at its best with scheduled maintenance, inspections, and performance optimization.",
    icon: "🔧",
    features: ["Scheduled Inspections", "Performance Optimization", "Priority Service", "Extended Coverage"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Smart Energy Solutions for Every Need</h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            At El Sol Energy Solutions UK, we deliver complete, future-ready energy systems designed for homes, businesses, and industries — ensuring performance, reliability, and sustainability.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {solutions.map((solution) => (
              <div key={solution.slug} className="bg-light p-8 rounded-lg shadow-md">
                <div className="text-6xl mb-4">{solution.icon}</div>
                <h2 className="text-3xl font-bold text-dark mb-4">{solution.title}</h2>
                <p className="text-gray-600 mb-6">{solution.description}</p>
                
                <h3 className="font-bold text-dark mb-3">Key Features:</h3>
                <ul className="space-y-2 mb-6">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-accent mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="inline-block bg-gradient-to-r from-secondary to-accent text-white px-6 py-3 rounded-full font-semibold hover:from-accent hover:to-secondary transition shadow-md"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-dark mb-4">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support services to ensure your solar system continues to perform at its best
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Installations */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">🔨</div>
              <h3 className="text-xl font-bold text-dark mb-3">Installations</h3>
              <p className="text-gray-600">
                Professional installation by MCS-certified engineers following UK safety and quality standards.
              </p>
            </div>

            {/* Repairs & Upgrades */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold text-dark mb-3">Repairs & Upgrades</h3>
              <p className="text-gray-600">
                Fast, reliable service for solar panels, inverters, and batteries to ensure uninterrupted power supply.
              </p>
            </div>

            {/* Consultation */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold text-dark mb-3">Consultation</h3>
              <p className="text-gray-600">
                Free expert consultation, feasibility studies, and ROI analysis for residential and commercial projects.
              </p>
            </div>

            {/* Energy Audit */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-dark mb-3">Energy Audit</h3>
              <p className="text-gray-600">
                Comprehensive assessment of your energy usage to identify efficiency improvements and cost-saving opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Not Sure Which Solution Is Right for You?</h2>
          <p className="text-white text-lg mb-8">Our experts are here to help you choose the perfect energy solution</p>
          <Link
            href="/quote"
            className="inline-block bg-white text-dark px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Get Free Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}


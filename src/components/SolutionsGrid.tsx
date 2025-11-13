import Link from "next/link";

const solutions = [
  {
    slug: "solar-pv",
    title: "Solar PV Systems",
    description: "Harness the power of the sun with high-efficiency solar panels designed for UK homes and businesses.",
    icon: "☀️",
    highlights: ["Smart Home Integration", "70–90% Energy Self-Sufficiency", "25-Year Panel Life"],
  },
  {
    slug: "battery-storage",
    title: "Battery Storage & Hybrid Systems",
    description: "Store excess solar energy and use it when needed. Anker SOLIX lithium-iron batteries (up to 30kWh).",
    icon: "🔋",
    highlights: ["10-Year Warranty", "Smart Charge Optimization", "IP66 Rated Protection"],
  },
  {
    slug: "ev-charging",
    title: "EV Charging Solutions",
    description: "Charge your electric vehicle faster and smarter with solar-compatible EV chargers.",
    icon: "⚡",
    highlights: ["Solar Integration", "Fast Charging", "Residential & Commercial"],
  },
  {
    slug: "commercial",
    title: "Commercial & Industrial Systems",
    description: "Hybrid solar + storage systems tailored for warehouses, offices, and factories.",
    icon: "🏢",
    highlights: ["3-Phase Power Solutions", "Scalable 5kW–250kW+", "Remote Monitoring"],
  },
  {
    slug: "monitoring",
    title: "System Monitoring & Maintenance",
    description: "24/7 real-time monitoring, preventive maintenance, and remote diagnostics.",
    icon: "📊",
    highlights: ["Real-Time Dashboards", "Warranty Management", "Technical Support"],
  },
  {
    slug: "amc",
    title: "Annual Maintenance (AMC)",
    description: "Keep your system performing at its best with scheduled maintenance and inspections.",
    icon: "🔧",
    highlights: ["Performance Optimization", "Regular Inspections", "Priority Service"],
  },
];

export default function SolutionsGrid() {
  return (
    <section className="py-16 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">Smart Energy Solutions for Every Need</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            At El Sol Energy Solutions UK, we deliver complete, future-ready energy systems designed for homes, businesses, and industries — ensuring performance, reliability, and sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution) => (
            <Link
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition group border border-gray-100"
            >
              <div className="text-5xl mb-4">{solution.icon}</div>
              <h3 className="text-2xl font-bold text-dark mb-3 group-hover:text-secondary transition">
                {solution.title}
              </h3>
              <p className="text-gray-600 mb-4">{solution.description}</p>
              
              <div className="mb-4">
                <p className="text-sm font-semibold text-dark mb-2">Highlights:</p>
                <ul className="space-y-1">
                  {solution.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <svg className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              
              <span className="text-secondary font-semibold group-hover:text-accent transition">
                Learn More →
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/solutions"
            className="inline-block bg-secondary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-dark transition"
          >
            View All Solutions
          </Link>
        </div>
      </div>
    </section>
  );
}


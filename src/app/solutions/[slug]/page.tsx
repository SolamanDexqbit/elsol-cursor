import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

// TODO: Replace with actual data fetching from CMS or database
const solutionsData: Record<string, any> = {
  "solar-pv": {
    title: "Solar PV Systems",
    description: "Harness the power of the sun with high-efficiency solar panels designed for UK homes and businesses",
    icon: "☀️",
    benefits: [
      "Smart Home Integration",
      "70–90% Energy Self-Sufficiency",
      "25-Year Panel Life",
      "Reduce electricity bills significantly",
      "MCS Certified Installation",
      "Clean, renewable energy",
    ],
    process: [
      "Free site survey and consultation",
      "Custom system design",
      "MCS certified installation",
      "Grid connection and certification",
      "Smart home integration setup",
    ],
  },
  "battery-storage": {
    title: "Battery Storage & Hybrid Systems",
    description: "Store excess solar energy and use it when needed — day or night",
    icon: "🔋",
    benefits: [
      "10-Year Warranty",
      "Smart Charge Optimization",
      "IP66 Rated Protection",
      "Up to 30kWh capacity with Anker SOLIX",
      "Backup power during outages",
      "Maximize solar self-consumption",
    ],
    process: [
      "Energy usage analysis",
      "Battery system sizing",
      "Anker SOLIX installation",
      "System integration and testing",
      "Smart monitoring configuration",
    ],
  },
  "ev-charging": {
    title: "EV Charging Solutions",
    description: "Charge your electric vehicle faster and smarter with solar-compatible EV chargers",
    icon: "⚡",
    benefits: [
      "Solar Integration",
      "Fast Charging Technology",
      "Smart Scheduling",
      "Residential & Commercial solutions",
      "Seamless system integration",
      "Reduced charging costs",
    ],
    process: [
      "Site survey and electrical assessment",
      "Charger selection and placement",
      "Professional installation",
      "Solar system integration",
      "Smart charging setup",
    ],
  },
  commercial: {
    title: "Commercial & Industrial Systems",
    description: "Hybrid solar + storage systems tailored for warehouses, offices, and factories",
    icon: "🏢",
    benefits: [
      "3-Phase Power Solutions",
      "Scalable 5kW–250kW+ Systems",
      "Remote Performance Monitoring",
      "Maximize ROI",
      "Reduce operational costs",
      "Corporate sustainability",
    ],
    process: [
      "Site assessment and energy audit",
      "ROI analysis and system design",
      "Commercial-grade installation",
      "3-phase integration",
      "Remote monitoring deployment",
    ],
  },
  monitoring: {
    title: "System Monitoring & Maintenance",
    description: "Stay in full control with 24/7 real-time monitoring and preventive maintenance",
    icon: "📊",
    benefits: [
      "Real-Time Dashboards",
      "Warranty Management",
      "Dedicated Technical Support",
      "Preventive Maintenance",
      "Remote diagnostics",
      "Performance optimization",
    ],
    process: [
      "Remote monitoring installation",
      "Dashboard configuration",
      "Scheduled maintenance setup",
      "Performance tracking",
      "Technical support activation",
    ],
  },
  amc: {
    title: "Annual Maintenance (AMC)",
    description: "Keep your system performing at its best with scheduled maintenance and inspections",
    icon: "🔧",
    benefits: [
      "Scheduled Inspections",
      "Performance Optimization",
      "Priority Service",
      "Extended Coverage",
      "Regular system checks",
      "Peace of mind",
    ],
    process: [
      "AMC contract setup",
      "Annual inspection scheduling",
      "Performance assessment",
      "Preventive maintenance",
      "Priority support access",
    ],
  },
};

export default function SolutionDetailPage({ params }: { params: { slug: string } }) {
  const solution = solutionsData[params.slug];

  // TODO: Handle 404 if solution doesn't exist
  if (!solution) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-dark mb-4">Solution Not Found</h1>
            <Link href="/solutions" className="text-primary hover:underline">
              Back to Solutions
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-7xl mb-6">{solution.icon}</div>
            <h1 className="text-5xl font-bold mb-4">{solution.title}</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {solution.description}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solution.benefits.map((benefit: string, index: number) => (
              <div key={index} className="flex items-start bg-light p-6 rounded-lg">
                <svg className="w-6 h-6 text-accent mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700 text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {solution.process.map((step: string, index: number) => (
              <div key={index} className="text-center">
                <div className="bg-primary text-dark w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Project Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TODO: Replace with actual project images */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Project Image {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-teal to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Interested in {solution.title}?</h2>
          <p className="text-white text-lg mb-8">Get a free, personalized quote today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-white text-secondary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Get Free Quote
            </Link>
            <Link
              href="/contact"
              className="bg-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-900 transition"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


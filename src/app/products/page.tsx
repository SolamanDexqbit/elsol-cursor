import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

// TODO: Replace with actual data from CMS or database
const products = [
  {
    sku: "solar-panel-450w",
    name: "450W Monocrystalline Solar Panel",
    category: "Solar Panels",
    description: "High-efficiency monocrystalline panel with 25-year warranty",
    price: "£299",
  },
  {
    sku: "inverter-5kw",
    name: "5kW Hybrid Inverter",
    category: "Inverters",
    description: "Smart inverter with battery compatibility and monitoring",
    price: "£1,499",
  },
  {
    sku: "tesla-powerwall-2",
    name: "Tesla Powerwall 2",
    category: "Battery Storage",
    description: "13.5kWh lithium-ion battery with backup gateway",
    price: "£8,500",
  },
  {
    sku: "ev-charger-7kw",
    name: "7kW EV Home Charger",
    category: "EV Charging",
    description: "Smart home EV charger with app control",
    price: "£899",
  },
  {
    sku: "mounting-kit",
    name: "Roof Mounting System",
    category: "Mounting",
    description: "Complete mounting kit for pitched roofs",
    price: "£450",
  },
  {
    sku: "monitoring-system",
    name: "Solar Monitoring System",
    category: "Monitoring",
    description: "Real-time monitoring with mobile app",
    price: "£199",
  },
];

const categories = ["All", "Solar Panels", "Inverters", "Battery Storage", "EV Charging", "Mounting", "Monitoring"];

export default function ProductsPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Premium solar energy products from the world's leading manufacturers
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-white transition"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.sku} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-dark mb-4">Why Choose Our Products?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-4xl mb-3">✓</div>
              <h3 className="font-bold text-lg mb-2">Premium Quality</h3>
              <p className="text-gray-600">Only the best products from trusted manufacturers</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🛡️</div>
              <h3 className="font-bold text-lg mb-2">Extended Warranties</h3>
              <p className="text-gray-600">Comprehensive warranties for peace of mind</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🔧</div>
              <h3 className="font-bold text-lg mb-2">Expert Installation</h3>
              <p className="text-gray-600">Professional installation included with purchase</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Help Choosing Products?</h2>
          <p className="text-white text-lg mb-8">Our experts will design the perfect system for your needs</p>
          <a
            href="/quote"
            className="inline-block bg-white text-dark px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Get Custom Quote
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}


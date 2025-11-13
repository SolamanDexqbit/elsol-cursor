import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

// TODO: Replace with actual data fetching
const productData: Record<string, any> = {
  "solar-panel-450w": {
    name: "450W Monocrystalline Solar Panel",
    category: "Solar Panels",
    price: "£299",
    description: "Premium monocrystalline solar panel with industry-leading efficiency and 25-year warranty.",
    specs: {
      "Power Output": "450W",
      "Efficiency": "22.1%",
      "Dimensions": "2094 x 1038 x 35mm",
      "Weight": "24.5kg",
      "Warranty": "25 years product, 30 years performance",
      "Cell Type": "Monocrystalline PERC",
    },
    features: [
      "High efficiency monocrystalline cells",
      "Excellent low-light performance",
      "Strong frame for wind and snow loads",
      "PID resistant",
      "Salt and ammonia corrosion resistant",
    ],
  },
};

export default function ProductDetailPage({ params }: { params: { sku: string } }) {
  const product = productData[params.sku];

  // TODO: Handle 404 if product doesn't exist
  if (!product) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-dark mb-4">Product Not Found</h1>
            <Link href="/products" className="text-primary hover:underline">
              Back to Products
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
      
      {/* Breadcrumb */}
      <section className="py-4 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary">Products</Link>
            <span>/</span>
            <span className="text-dark font-semibold">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center mb-4">
                {/* TODO: Replace with actual product images */}
                <span className="text-gray-500">Product Image</span>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-gray-200 h-24 rounded-lg flex items-center justify-center cursor-pointer hover:opacity-75">
                    <span className="text-xs text-gray-500">{i}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="text-sm text-secondary font-semibold mb-2">{product.category}</div>
              <h1 className="text-4xl font-bold text-dark mb-4">{product.name}</h1>
              <div className="text-3xl font-bold text-primary mb-6">{product.price}</div>
              <p className="text-gray-700 text-lg mb-8">{product.description}</p>

              <div className="bg-light p-6 rounded-lg mb-8">
                <h2 className="text-xl font-bold text-dark mb-4">Key Features</h2>
                <ul className="space-y-2">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4">
                <Link
                  href="/quote"
                  className="flex-1 bg-primary text-dark px-6 py-3 rounded-full font-semibold text-center hover:bg-secondary hover:text-white transition"
                >
                  Request Quote
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 bg-white border-2 border-secondary text-secondary px-6 py-3 rounded-full font-semibold text-center hover:bg-secondary hover:text-white transition"
                >
                  Ask Question
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8">Technical Specifications</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <tbody>
                {Object.entries(product.specs).map(([key, value]: [string, any], index: number) => (
                  <tr key={key} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                    <td className="px-6 py-4 font-semibold text-dark">{key}</td>
                    <td className="px-6 py-4 text-gray-700">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* TODO: Add related products */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-light p-6 rounded-lg">
                <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Related Product {i}</span>
                </div>
                <h3 className="font-bold text-dark mb-2">Product Name</h3>
                <p className="text-gray-600 text-sm mb-3">Brief description</p>
                <div className="text-lg font-bold text-primary">£XXX</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}




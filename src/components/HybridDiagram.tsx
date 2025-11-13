export default function HybridDiagram() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-dark mb-4">How Solar Energy Works</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Understanding your complete solar energy system
          </p>
        </div>

        {/* Diagram Placeholder */}
        <div className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-lg p-12 min-h-96 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">☀️</div>
              <h3 className="font-bold text-lg mb-2">Solar Panels</h3>
              <p className="text-sm text-gray-600">Convert sunlight into DC electricity</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🔌</div>
              <h3 className="font-bold text-lg mb-2">Inverter</h3>
              <p className="text-sm text-gray-600">Converts DC to AC for home use</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-3">🏠</div>
              <h3 className="font-bold text-lg mb-2">Your Home</h3>
              <p className="text-sm text-gray-600">Powers appliances and devices</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-accent bg-opacity-10 p-6 rounded-lg">
            <h4 className="font-bold text-lg mb-2 text-dark">Battery Storage</h4>
            <p className="text-gray-600">Store excess energy for use during peak times or at night</p>
          </div>
          <div className="bg-primary bg-opacity-10 p-6 rounded-lg">
            <h4 className="font-bold text-lg mb-2 text-dark">Grid Connection</h4>
            <p className="text-gray-600">Export surplus energy back to the grid and earn credits</p>
          </div>
        </div>

        {/* TODO: Replace with actual SVG diagram showing solar panel → inverter → battery → home → grid flow */}
      </div>
    </section>
  );
}




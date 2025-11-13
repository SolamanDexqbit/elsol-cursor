import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

// TODO: Replace with actual project data
const projects = [
  { id: "1", url: "", title: "Residential Installation - London", category: "Residential" },
  { id: "2", url: "", title: "Commercial Warehouse - Manchester", category: "Commercial" },
  { id: "3", url: "", title: "School Solar Project - Birmingham", category: "Commercial" },
  { id: "4", url: "", title: "Farm Solar Array - Yorkshire", category: "Commercial" },
  { id: "5", url: "", title: "Tesla Powerwall Installation", category: "Battery Storage" },
  { id: "6", url: "", title: "EV Charging Station", category: "EV Charging" },
];

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our portfolio of successful solar installations across the UK
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50MW+</div>
              <div className="text-gray-600">Total Capacity</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">£25M+</div>
              <div className="text-gray-600">Savings Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15,000t</div>
              <div className="text-gray-600">CO₂ Offset</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Project Gallery</h2>
          <Gallery images={projects} />
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">Featured Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* TODO: Add real case studies */}
            {[1, 2].map((i) => (
              <div key={i} className="bg-light rounded-lg overflow-hidden shadow-md">
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  <span className="text-gray-500">Case Study Image {i}</span>
                </div>
                <div className="p-6">
                  <div className="text-sm text-secondary font-semibold mb-2">Commercial Installation</div>
                  <h3 className="text-2xl font-bold text-dark mb-3">Case Study Title</h3>
                  <p className="text-gray-600 mb-4">
                    Brief description of the project, challenges, and results achieved.
                  </p>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="font-bold text-primary">50kW</div>
                      <div className="text-sm text-gray-600">System Size</div>
                    </div>
                    <div>
                      <div className="font-bold text-primary">£15k</div>
                      <div className="text-sm text-gray-600">Annual Savings</div>
                    </div>
                    <div>
                      <div className="font-bold text-primary">3.5yr</div>
                      <div className="text-sm text-gray-600">ROI Period</div>
                    </div>
                  </div>
                  <button className="text-secondary font-semibold hover:text-primary transition">
                    Read Full Case Study →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Want to See Your Project Here?</h2>
          <p className="text-white text-lg mb-8">Let's discuss how we can help you go solar</p>
          <a
            href="/quote"
            className="inline-block bg-white text-dark px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Start Your Project
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}


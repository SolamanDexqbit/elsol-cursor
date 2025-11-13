import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BlogList from "@/components/BlogList";

// TODO: Replace with actual blog data from CMS
const blogPosts = [
  {
    slug: "solar-panels-uk-2024",
    title: "The Complete Guide to Solar Panels in the UK (2024)",
    excerpt: "Everything you need to know about installing solar panels in the UK, from costs to benefits and government incentives.",
    date: "Nov 5, 2024",
    category: "Guides",
    author: "John Smith",
  },
  {
    slug: "battery-storage-worth-it",
    title: "Is Battery Storage Worth It in 2024?",
    excerpt: "Analyzing the costs and benefits of adding battery storage to your solar installation in the current market.",
    date: "Oct 28, 2024",
    category: "Analysis",
    author: "Sarah Johnson",
  },
  {
    slug: "commercial-solar-roi",
    title: "Commercial Solar ROI: What UK Businesses Need to Know",
    excerpt: "Understanding the return on investment for commercial solar installations, including tax incentives and case studies.",
    date: "Oct 15, 2024",
    category: "Business",
    author: "David Miller",
  },
];

const categories = ["All", "Guides", "News", "Analysis", "Business", "Technology"];

export default function BlogPage() {
  return (
    <>
      <Nav />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent via-secondary to-teal text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Blog & Insights</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expert insights on solar energy, sustainability, and renewable technology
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

      {/* Featured Post */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-gray-200 h-96 lg:h-auto flex items-center justify-center">
                <span className="text-gray-500">Featured Post Image</span>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="text-sm text-primary font-semibold mb-2">FEATURED POST</div>
                <h2 className="text-3xl font-bold text-dark mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-gray-500">{blogPosts[0].date}</span>
                  <span className="text-sm text-gray-500">By {blogPosts[0].author}</span>
                </div>
                <a
                  href={`/blog/${blogPosts[0].slug}`}
                  className="inline-block bg-gradient-to-r from-secondary to-accent text-white px-6 py-3 rounded-full font-semibold hover:from-accent hover:to-secondary transition shadow-md"
                >
                  Read Article
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog List */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8">Latest Articles</h2>
          <BlogList posts={blogPosts} />
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-gray-300 text-lg mb-8">
            Subscribe to our newsletter for the latest solar energy news and insights
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-green-400 transition shadow-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}


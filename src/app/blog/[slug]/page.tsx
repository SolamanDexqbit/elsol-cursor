import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BlogPost from "@/components/BlogPost";
import Link from "next/link";

// TODO: Replace with actual data fetching
const blogData: Record<string, any> = {
  "solar-panels-uk-2024": {
    title: "The Complete Guide to Solar Panels in the UK (2024)",
    content: `
      This is a comprehensive guide to solar panel installation in the UK. 
      
      [TODO: Replace with actual rich text content / markdown]
      
      Topics covered:
      - Current costs and pricing
      - Government incentives and grants
      - Installation process
      - ROI calculations
      - Choosing the right system
      - Maintenance requirements
    `,
    date: "November 5, 2024",
    author: "John Smith",
    category: "Guides",
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogData[params.slug];

  // TODO: Handle 404 if post doesn't exist
  if (!post) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-dark mb-4">Post Not Found</h1>
            <Link href="/blog" className="text-primary hover:underline">
              Back to Blog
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
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span>/</span>
            <span className="text-dark font-semibold">{post.title}</span>
          </div>
        </div>
      </section>

      {/* Blog Post Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogPost {...post} />
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* TODO: Add related posts */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <span className="text-gray-500">Related Post {i}</span>
                </div>
                <div className="p-6">
                  <div className="text-sm text-secondary font-semibold mb-2">Category</div>
                  <h3 className="text-xl font-bold text-dark mb-2">Related Article Title</h3>
                  <p className="text-gray-600 text-sm mb-4">Brief excerpt of the related article...</p>
                  <span className="text-secondary font-semibold hover:text-primary transition text-sm">
                    Read More →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Never Miss an Update</h2>
          <p className="text-gray-300 text-lg mb-8">
            Get the latest solar energy insights delivered to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-primary text-dark px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition"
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




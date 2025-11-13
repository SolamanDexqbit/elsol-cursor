import Link from "next/link";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author: string;
  imageUrl?: string;
}

interface BlogListProps {
  posts: BlogPost[];
}

export default function BlogList({ posts }: BlogListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
        >
          <div className="bg-gray-200 h-48 flex items-center justify-center">
            {/* TODO: Replace with actual blog post image */}
            {post.imageUrl ? (
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-500">Blog Image</span>
            )}
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-secondary font-semibold">{post.category}</span>
              <span className="text-sm text-gray-500">{post.date}</span>
            </div>
            <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition">
              {post.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">By {post.author}</span>
              <span className="text-secondary font-semibold group-hover:text-primary transition text-sm">
                Read More →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}




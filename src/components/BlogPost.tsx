interface BlogPostProps {
  title: string;
  content: string;
  date: string;
  author: string;
  category: string;
  imageUrl?: string;
}

export default function BlogPost({ title, content, date, author, category, imageUrl }: BlogPostProps) {
  return (
    <article className="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">
      {imageUrl && (
        <div className="bg-gray-200 h-96 flex items-center justify-center">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-8 md:p-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm text-secondary font-semibold">{category}</span>
          <span className="text-sm text-gray-500">{date}</span>
          <span className="text-sm text-gray-500">By {author}</span>
        </div>
        <h1 className="text-4xl font-bold text-dark mb-6">{title}</h1>
        <div className="prose prose-lg max-w-none text-gray-700">
          {/* TODO: Use proper markdown/rich text renderer */}
          <p>{content}</p>
        </div>
      </div>
    </article>
  );
}




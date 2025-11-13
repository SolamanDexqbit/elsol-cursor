import Link from "next/link";

interface ProductCardProps {
  sku: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  imageUrl?: string;
}

export default function ProductCard({ sku, name, category, description, price, imageUrl }: ProductCardProps) {
  return (
    <Link href={`/products/${sku}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group">
      <div className="bg-gray-200 h-48 flex items-center justify-center">
        {/* TODO: Replace with actual product image */}
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-500">Product Image</span>
        )}
      </div>
      <div className="p-6">
        <div className="text-sm text-secondary font-semibold mb-1">{category}</div>
        <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-primary transition">{name}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        {price && (
          <div className="text-lg font-bold text-primary">{price}</div>
        )}
        <span className="text-secondary font-semibold group-hover:text-primary transition text-sm">
          View Details →
        </span>
      </div>
    </Link>
  );
}




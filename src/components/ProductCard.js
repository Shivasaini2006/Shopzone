import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const discount = Math.floor(Math.random() * 50) + 5; // Random discount 5-55%
  const originalPrice = (product.price / (1 - discount / 100)).toFixed(2);

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition duration-300 flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block flex-shrink-0">
        <div className="w-full h-40 bg-gray-100 overflow-hidden flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 flex flex-col flex-grow">
        {/* Title */}
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-sm line-clamp-2 text-gray-900 hover:text-blue-600 transition">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 my-2">
          <div className="flex text-yellow-400 text-xs">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span className="text-xs text-blue-600 hover:text-orange-600 cursor-pointer">
            ({Math.floor(Math.random() * 5000) + 100})
          </span>
        </div>

        {/* Price */}
        <div className="mb-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-red-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-gray-500 line-through">
              ${originalPrice}
            </span>
            <span className="text-xs font-semibold text-red-600">
              -{discount}%
            </span>
          </div>
        </div>

        {/* Stock Info */}
        <div className="text-xs text-gray-600 mb-2">
          {product.stock > 0 ? (
            <span className="text-green-600 font-semibold">In Stock</span>
          ) : (
            <span className="text-red-600 font-semibold">Out of Stock</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Link
          to={`/product/${product.id}`}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-2 rounded text-sm transition mt-auto"
        >
          Add to Cart
        </Link>
      </div>
    </div>
  );
}

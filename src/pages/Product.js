import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Loading />;
  if (error) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    </div>
  );
  if (!product) return null;

  const discount = Math.floor(Math.random() * 50) + 5;
  const originalPrice = (product.price / (1 - discount / 100)).toFixed(2);
  const images = [product.thumbnail, product.thumbnail];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-600">
        <button onClick={() => navigate('/')} className="hover:text-blue-600">
          Home
        </button>
        <span className="mx-2">/</span>
        <button onClick={() => navigate('/shop')} className="hover:text-blue-600">
          Shop
        </button>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-semibold">{product.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div>
            {/* Main Image */}
            <div className="bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden h-96">
              <img
                src={images[selectedImage] || product.thumbnail}
                alt={product.title}
                className="max-w-xs object-cover"
              />
            </div>
            {/* Thumbnail Images */}
            <div className="flex gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg border-2 overflow-hidden bg-gray-50 ${
                    selectedImage === idx
                      ? 'border-orange-500'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            {/* Title and Brand */}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <p className="text-gray-600 mb-4 text-sm">{product.brand}</p>

            {/* Rating and Reviews */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {'\u2605'.repeat(Math.floor(product.rating))}
                  {'\u2606'.repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="text-blue-600 hover:text-orange-600 cursor-pointer font-semibold">
                  ({Math.floor(Math.random() * 5000) + 100} reviews)
                </span>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold text-red-600">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-2xl text-gray-400 line-through">
                  ${originalPrice}
                </span>
                <span className="text-xl font-bold text-red-600">
                  -{discount}%
                </span>
              </div>
              <p className="text-green-700 font-semibold mt-2">
                Save ${(originalPrice - product.price).toFixed(2)}
              </p>
            </div>

            {/* Offers Section */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-bold text-gray-900 mb-3">Special Offers</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-red-600 font-bold">🎁</span>
                  <span>Free delivery on this order</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Secure transaction</span>
                </div>
              </div>
            </div>

            {/* Stock and Quantity */}
            <div className="mb-6 pb-6 border-b">
              <p className="mb-4 font-semibold text-gray-900">
                {product.stock > 0 ? (
                  <span className="text-green-700">In Stock</span>
                ) : (
                  <span className="text-red-700">Out of Stock</span>
                )}
              </p>

              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-semibold">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() =>
                      setQuantity(
                        Math.min(product.stock || 10, quantity + 1)
                      )
                    }
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 py-3 rounded-lg font-bold text-lg transition ${
                  product.stock === 0
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'
                }`}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button className="flex-1 border-2 border-gray-300 text-gray-900 py-3 rounded-lg font-bold hover:bg-gray-50 transition">
                Buy Now
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t pt-6">
              <h3 className="font-bold text-gray-900 mb-4">Product Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Brand</span>
                  <span className="font-semibold">{product.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-semibold">{product.rating} ⭐</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Availability</span>
                  <span className="font-semibold">
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-12 pt-8 border-t">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About this item</h2>
          <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

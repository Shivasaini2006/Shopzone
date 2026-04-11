import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data.products || []);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products.filter((p) => {
      const priceMatch =
        p.price >= priceRange[0] && p.price <= priceRange[1];
      const ratingMatch = selectedRating === 0 || p.rating >= selectedRating;
      const categoryMatch = !categoryFilter || p.category === categoryFilter;
      return priceMatch && ratingMatch && categoryMatch;
    });
    setFilteredProducts(filtered);
  }, [products, priceRange, selectedRating, categoryFilter]);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {categoryFilter ? `${categoryFilter} Products` : 'Browse Products'}
          </h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden bg-gray-900 text-white px-4 py-2 rounded-lg font-semibold"
          >
            {showFilters ? '✕ Close Filters' : '☰ Filters'}
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters - Amazon Style */}
          <aside
            className={`w-64 flex-shrink-0 ${
              showFilters ? 'block' : 'hidden'
            } md:block`}
          >
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 sticky top-40">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Filters</h2>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3 text-sm">
                  Price Range
                </h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">
                    ${priceRange[0]} - ${priceRange[1]}
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-800 mb-3 text-sm">
                  Customer Reviews
                </h3>
                <div className="space-y-2">
                  {[0, 4, 3, 2, 1].map((rating) => (
                    <label
                      key={rating}
                      className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={selectedRating === rating}
                        onChange={(e) =>
                          setSelectedRating(Number(e.target.value))
                        }
                        className="w-4 h-4"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        {rating === 0
                          ? 'All Ratings'
                          : `${rating}⭐ & Up`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters Button */}
              <button
                onClick={() => {
                  setPriceRange([0, 1000]);
                  setSelectedRating(0);
                }}
                className="w-full mt-6 border border-gray-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Clear Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
                {error}
              </div>
            )}

            {/* Results Count */}
            <div className="mb-6 text-sm text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600 text-lg">
                    No products match your filters
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

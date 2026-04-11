import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      text: "Season Start Sale! Premium Sports Gear",
      bg: "bg-cover bg-center bg-no-repeat",
      style: { backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/socker.jpg')" }
    },
    {
      id: 2,
      text: "Free Shipping on Orders Over $50",
      bg: "bg-cover bg-center bg-no-repeat",
      style: { backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/banner_2.png')" }
    },
    {
      id: 3,
      text: "Upgrade Your Game With Elite Equipment",
      bg: "bg-cover bg-center bg-no-repeat",
      style: { backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/banner_3.png')" }
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="bg-white">
      {/* Hero Banner Carousel */}
      <section className="relative h-96 overflow-hidden">
        {banners.map((banner, idx) => (
          <div
            key={banner.id}
            className={`absolute inset-0 ${banner.bg} transition-opacity duration-1000 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            } flex items-center justify-center`}
            style={banner.style ? banner.style : {}}
          >
            <div className="text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-md">{banner.text}</h1>
              <Link
                to="/shop"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold transition shadow-lg"
              >
                Shop Now
              </Link>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition ${
                idx === currentSlide ? 'bg-yellow-400' : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            { name: 'Helmets', emoji: '🪖' },
            { name: 'Tires', emoji: '🛞' },
            { name: 'Engine Parts', emoji: '⚙️' },
            { name: 'Brakes', emoji: '🛑' },
            { name: 'Accessories', emoji: '🏍️' },
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${cat.name}`}
              className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-xl transition bg-white group"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{cat.emoji}</div>
              <h3 className="font-semibold text-gray-900">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Deals */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Today's Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 1, title: 'Premium Motor Oils', desc: 'Keep your engine running smooth' },
              { id: 2, title: 'Performance Exhausts', desc: 'Upgrade your sound and power' },
              { id: 3, title: 'Riding Gear Clearance', desc: 'Stay safe on the road' }
            ].map((deal) => (
              <div key={deal.id} className="bg-white rounded-lg overflow-hidden shadow-md border border-red-300 hover:shadow-lg transition">
                <div className="bg-red-600 text-white p-4">
                  <h3 className="font-bold text-lg">{deal.title}</h3>
                  <p className="text-sm">{deal.desc}</p>
                </div>
                <Link to="/shop" className="block p-4 hover:bg-gray-50 transition">
                  <div className="text-yellow-600 font-bold text-lg">Up to 60% Off</div>
                  <div className="text-gray-600 text-sm mt-2">Click to view deals →</div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

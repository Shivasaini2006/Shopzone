import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 text-gray-900">Shopping Cart</h1>
          <div className="bg-white rounded-lg shadow-md p-12 text-center border border-gray-200">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-600 text-lg mb-6">Your cart is empty</p>
            <Link
              to="/shop"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg transition font-bold inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600 mb-8">You have {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>

        <div className="flex gap-6">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 py-6 border-b last:border-b-0 hover:bg-gray-50 padding-2 transition"
                >
                  {/* Product Image */}
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-lg bg-gray-100 flex-shrink-0"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`} className="hover:text-blue-600">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-3">{item.brand}</p>
                    <p className="text-2xl font-bold text-red-600 mb-3">
                      ${item.price.toFixed(2)}
                    </p>
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price and Remove */}
                  <div className="text-right flex flex-col items-end justify-between h-full">
                    <div>
                      <p className="text-xl font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">${item.price.toFixed(2)} each</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-blue-600 hover:text-red-600 font-semibold text-sm transition mt-4"
                    >
                      Remove from Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-80">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-40">
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4 pb-4 border-b">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal ({cart.length} item{cart.length !== 1 ? 's' : ''})</span>
                    <span className="font-semibold">${getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax</span>
                    <span className="font-semibold">Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl mb-6">
                  <span className="font-bold text-gray-900">Total:</span>
                  <span className="font-bold text-red-600">${getTotalPrice()}</span>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <Link
                  to="/checkout"
                  className="block w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg transition font-bold text-center"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="block w-full border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-50 transition font-semibold text-center"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PricingCard = ({ summary }) => {
  if (!summary) return null; // Don't render if summary is not ready

  const { totalQuantity, totalPrice, discountedPrice } = summary;
  const savings = discountedPrice - totalPrice;

  return (
    <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">
        Order Summary
      </h2>

      {/* Quantity */}
      <div className="flex justify-between text-gray-700 mb-2">
        <span>Total Items:</span>
        <span className="font-medium">{totalQuantity}</span>
      </div>

      {/* Price before discount */}
      <div className="flex justify-between text-gray-600 mb-2">
        <span>Original Price:</span>
        <span className="line-through">₹{discountedPrice.toFixed(2)}</span>
      </div>

      {/* Final Price */}
      <div className="flex justify-between text-gray-800 mb-2">
        <span>Final Price:</span>
        <span className="text-xl font-bold text-pink-600">
          ₹{totalPrice.toFixed(2)}
        </span>
      </div>

      {/* Savings */}
      <div className="flex justify-between text-green-700 font-medium mb-4">
        <span>You Save:</span>
        <span>-₹{savings.toFixed(2)}</span>
      </div>

      {/* Checkout Button */}
      <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-lg transition">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default PricingCard;

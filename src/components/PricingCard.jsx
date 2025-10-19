import axios from "axios";
import { Base_Url } from "../constants";

import { useSelector } from "react-redux";

const PricingCard = ({ summary, refreshCart }) => {
  const user = useSelector((state) => state.user.user);
  if (!summary) return null; // Don't render if summary is not ready

  const { totalQuantity, totalPrice, discountedPrice } = summary;
  const savings = discountedPrice - totalPrice;

  const handleBuyClick = async () => {
    const order = await axios.post(
      Base_Url + "/payment/create",
      {},
      {
        withCredentials: true,
      }
    );

    // Open Razorpay Checkout
    const { amount, keyId, currency, notes, orderId } = order.data;
    const options = {
      key: keyId, // Replace with your Razorpay key_id
      amount: amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: currency,
      name: "MyShop",
      description: "Buy more & more again",
      order_id: orderId, // This is the order_id created in the backend
      // Your success URL
      prefill: {
        name: notes.userName,
        contact: "9999999999",
      },
      handler: async function (response) {
        try {
          await axios.delete(`${Base_Url}/clear/${user._id}`, {
            withCredentials: true,
          });
          alert("Payment Successful! Cart cleared.");
          if (refreshCart) refreshCart();
        } catch (err) {
          console.error("Error clearing cart:", err);
        }
      },
      theme: {
        color: "#F37254",
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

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
      <button
        onClick={() => handleBuyClick()}
        className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-lg transition"
      >
        Proceed to Pay
      </button>
    </div>
  );
};

export default PricingCard;
